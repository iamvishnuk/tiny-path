'use server';
import { connectToMongoDB } from '@/lib/mongoose';
import LinkModel from '@/model/links.model';

// function to check if a code is unique in the database
export const isUniqueCode = async (code: string): Promise<boolean> => {
  await connectToMongoDB();
  const existingLink = await LinkModel.findOne({ code });

  return !existingLink;
};
