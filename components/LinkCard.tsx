'use client';
import {
  ChartColumn,
  Check,
  Copy,
  CornerDownRight,
  MoreHorizontalIcon,
  Pen,
  Trash
} from 'lucide-react';
import { Button } from './ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle
} from './ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup
} from './ui/dropdown-menu';
import Link from 'next/link';
import { useState } from 'react';
import { ILink } from '@/definition/interface';
import ConfirmDialog from './ConfirmDialog';

type Props = {
  link: ILink;
  onDelete: (linkCode: string) => Promise<boolean>;
};

const LinkCard = ({ link, onDelete }: Props) => {
  const [copied, setCopied] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCopy = async (url: string) => {
    await navigator.clipboard.writeText(url);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleDelete = async () => {
    const success = await onDelete(link.code);
    if (success) {
      setShowConfirm(false);
    }
  };

  return (
    <Card className='gap-0'>
      <CardHeader className='items-center'>
        <CardTitle className=''>
          <Link
            href={`/edit/${link._id as string}`}
            className='line-clamp-1 capitalize hover:underline'
          >
            {link.title}
          </Link>
        </CardTitle>
        <CardAction>
          <Button
            className='hidden md:inline-flex'
            variant='ghost'
            size='icon'
          >
            <ChartColumn />
            <span className='sr-only'>Analytics</span>
          </Button>
          <Button
            className='hidden md:inline-flex'
            variant='ghost'
            size='icon'
            asChild
          >
            <Link href={`/edit/${link._id as string}`}>
              <Pen />
              <span className='sr-only'>Edit</span>
            </Link>
          </Button>
          <Button
            className='hidden md:inline-flex'
            variant='ghost'
            size='icon'
            onClick={() => setShowConfirm(true)}
          >
            <Trash />
            <span className='sr-only'>Delete</span>
          </Button>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                className='inline-flex md:hidden'
                variant='outline'
                size='icon'
              >
                <MoreHorizontalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='start'>
              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link href={`/edit/${link._id as string}`}>
                    <Pen className='mr-2' /> Edit
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ChartColumn className='mr-2' /> Analytics
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowConfirm(true)}>
                  <Trash className='mr-2' /> Delete
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className='space-y-1.5'>
        <div className='flex items-center gap-1'>
          <Link
            href={`/${link.code}`}
            className='font-medium text-blue-700 underline'
          >
            {`/${link.code}`}
          </Link>
          <Button
            variant='ghost'
            size='icon-sm'
            onClick={() => handleCopy('http://localhost:3000/hello')}
          >
            {copied ? <Check /> : <Copy />}
          </Button>
        </div>
        <div className='flex items-center gap-2'>
          <CornerDownRight size={15} />
          <Link
            href={link.destinationURL}
            className='line-clamp-1 hover:underline'
          >
            {link.destinationURL}
          </Link>
        </div>
      </CardContent>
      <ConfirmDialog
        open={showConfirm}
        setOpen={setShowConfirm}
        onConfirm={handleDelete}
      />
    </Card>
  );
};

export default LinkCard;
