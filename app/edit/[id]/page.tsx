import LinkForm from '@/components/forms/LinkForm';
import { ILink } from '@/definition/interface';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ id: string }>;
};

const page = async ({ params }: Props) => {
  const { id } = await params;

  const res = await fetch(`${process.env.URL}/api/links/update/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    return notFound();
  }

  const data = await res.json();
  const link: ILink = data?.data;

  return (
    <div>
      <h2 className='text-3xl font-semibold'>Edit link</h2>
      <LinkForm initialData={link} />
    </div>
  );
};

export default page;
