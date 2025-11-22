import z from 'zod/v3';

export const LinkSchema = z.object({
  title: z.string().min(2, { message: 'title must be at least 2 characters' }),
  destinationURL: z
    .string()
    .min(1, { message: 'Destination URL is required' })
    .url({ message: 'Enter valid URL' }),
  code: z
    .string()
    .regex(/^[A-Za-z0-9]{6,8}$/, {
      message: 'code must be 6-8 alphanumeric characters'
    })
    .optional()
    .or(z.literal(''))
});
