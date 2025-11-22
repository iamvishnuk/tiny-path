import { connectToMongoDB } from '@/lib/mongoose';
import LinkModel from '@/model/links.model';
import { NextRequest } from 'next/server';

connectToMongoDB();

export async function POST(request: NextRequest) {
  const body = await request.json();

  // check if the code already exists in the database
  const existingLink = await LinkModel.findOne({ code: body.code });

  // If code exists, return 409 Conflict response
  if (existingLink) {
    return new Response(
      JSON.stringify({ message: 'Code already exists', ok: false }),
      {
        status: 409,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const newLink = await LinkModel.create(body);

  if (!newLink) {
    return new Response(
      JSON.stringify({ message: 'Failed to create link', ok: false }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  return new Response(
    JSON.stringify({
      message: 'Link created successfully',
      ok: true,
      data: newLink
    }),
    {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}

// -> Api to get all /api/links
export async function GET() {
  const links = await LinkModel.find();

  return new Response(
    JSON.stringify({
      message: 'Links fetched successfully',
      ok: true,
      data: links
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
}
