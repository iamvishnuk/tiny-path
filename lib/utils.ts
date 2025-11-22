import { isUniqueCode } from '@/data-access/link';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// A utility function to generate a random alphanumeric code of length 6-8
export function generateRandomCode() {
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const length = Math.floor(Math.random() * 3) + 6; // Random length between 6-8
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export const generateUniqueCode = async (): Promise<string> => {
  let code: string;
  let isUnique: boolean;

  do {
    code = generateRandomCode();
    isUnique = await isUniqueCode(code);
  } while (!isUnique);

  return code;
};
