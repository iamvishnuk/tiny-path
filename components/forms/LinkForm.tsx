'use client';

import { Controller, useForm } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '../ui/card';
import z from 'zod/v3';
import { LinkSchema } from '@/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { Field, FieldError, FieldGroup, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from '../ui/input-group';
import { WandSparkles } from 'lucide-react';
import { generateUniqueCode } from '@/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { ILink } from '@/definition/interface';

type Props = {
  initialData?: ILink;
};

const LinkForm = ({ initialData }: Props) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof LinkSchema>>({
    resolver: zodResolver(LinkSchema),
    defaultValues: {
      title: initialData ? initialData?.title : '',
      destinationURL: initialData ? initialData?.destinationURL : '',
      code: initialData ? initialData?.code : ''
    }
  });

  // Function to handle code generation
  const handleGenerateCode = async () => {
    const code = await generateUniqueCode();
    form.setValue('code', code);
  };

  const onSubmit = async (data: z.infer<typeof LinkSchema>) => {
    const url = initialData
      ? `/api/links/update/${initialData._id}`
      : '/api/links';
    const method = initialData ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method: method,
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const result = await res.json();

    if (!result.ok) {
      toast.error(
        result.message || initialData
          ? 'Failed to update link.'
          : 'Failed to create link.'
      );
      return;
    }

    toast.success(
      initialData ? 'Link updated successfully!' : 'Link created successfully!'
    );
    form.reset();
    router.push('/');
  };

  return (
    <Card className='mt-5'>
      <CardHeader>
        <CardTitle>Link details</CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-3'
          id='form-link'
        >
          <FieldGroup>
            <Controller
              name='destinationURL'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Destination URL<span className='text-red-500'>*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder='https://example.com/long-url'
                    autoComplete='off'
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name='code'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Custom code <span className='text-xs'>(optional)</span>
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder='Enter custom code'
                      autoComplete='off'
                    />
                    <InputGroupAddon align='inline-end'>
                      <InputGroupButton
                        variant='outline'
                        className='cursor-pointer'
                        onClick={handleGenerateCode}
                      >
                        <span className='sr-only'>Generate</span>
                        <WandSparkles />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name='title'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Title<span className='text-red-500'>*</span>
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder='Enter title'
                    autoComplete='off'
                  />
                  {fieldState.error && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field
          orientation='horizontal'
          className='justify-end'
        >
          <Button
            type='button'
            variant='outline'
            onClick={() => form.reset()}
          >
            Cancel
          </Button>
          <Button
            type='submit'
            form='form-link'
          >
            {initialData ? 'Update Link' : 'Create Link'}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};

export default LinkForm;
