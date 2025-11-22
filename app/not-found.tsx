import { Button } from '@/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from '@/components/ui/empty';
import { AlertCircle, Home } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='flex min-h-[60vh] items-center justify-center'>
      <Empty className='border-none'>
        <EmptyHeader>
          <EmptyMedia variant='icon'>
            <AlertCircle className='text-muted-foreground size-8' />
          </EmptyMedia>
          <EmptyTitle className='text-4xl font-bold'>404</EmptyTitle>
          <EmptyDescription className='text-lg'>
            Oops! The page you&apos;re looking for doesn&apos;t exist.
            <br />
            It might have been moved, deleted, or you entered the wrong URL.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            asChild
            variant='outline'
          >
            <Link href='/'>
              <Home />
              Go Home
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
