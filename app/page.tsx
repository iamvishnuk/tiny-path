import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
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
    </div>
  );
}
