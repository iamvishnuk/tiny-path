'use client';
import LinkCard from '@/components/LinkCard';
import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { Separator } from '@/components/ui/separator';
import { ILink } from '@/definition/interface';
import { LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function Home() {
  const [links, setLinks] = useState<ILink[]>([]);

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/links', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!res.ok) {
        throw new Error('Failed to fetch links');
      }

      const data = await res.json();
      setLinks(data?.data || []);
    } catch {
      toast.error('Something went wrong while fetching links.');
    }
  };

  const handleDelete = async (linkCode: string) => {
    try {
      const res = await fetch(`/api/links/${linkCode}`, {
        method: 'DELETE'
      });

      if (!res.ok) {
        toast.error('Failed to delete the link.');
        return false;
      }

      toast.success('Link deleted successfully!');
      // Refetch the links after successful deletion
      await fetchLinks();
      return true;
    } catch {
      toast.error('Failed to delete the link.');
      return false;
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  return (
    <div>
      <div className='flex items-center justify-between'>
        <h2 className='text-3xl font-semibold'>Links</h2>
        <Button
          variant='outline'
          asChild
        >
          <Link href='/add'>Add Link</Link>
        </Button>
      </div>
      <Separator className='my-3' />
      <div className='space-y-3'>
        {links.length > 0 ? (
          links.map((link) => (
            <LinkCard
              key={link._id as string}
              link={link}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant='icon'>
                <LinkIcon />
              </EmptyMedia>
              <EmptyTitle>No Links yet</EmptyTitle>
              <EmptyDescription>
                You haven&apos;t created any links yet. Get started by creating
                your first link.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                asChild
                variant='outline'
              >
                <Link href={'/add'}>Add Link</Link>
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </div>
    </div>
  );
}
