import { connectToMongoDB } from '@/lib/mongoose';
import LinkModel from '@/model/links.model';
import { NextRequest } from 'next/server';

connectToMongoDB();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;

    // Validate if id is a valid MongoDB ObjectId
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return new Response(
        JSON.stringify({
          message: 'Invalid ID format',
          ok: false,
          error: 'ID must be a valid MongoDB ObjectId'
        }),
        { status: 400, headers: { 'content-type': 'application/json' } }
      );
    }

    const link = await LinkModel.findById(id);

    if (!link) {
      return new Response(
        JSON.stringify({
          message: 'Link not found',
          ok: false,
          error: 'No link found with the provided ID'
        }),
        { status: 404, headers: { 'content-type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        message: 'Link fetched successfully',
        ok: true,
        data: link
      }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({
        message: 'Internal server error',
        ok: false,
        error: 'Failed to fetch link'
      }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    const body = await request.json();

    const updatedLink = await LinkModel.findByIdAndUpdate(id, body, {
      new: true
    });

    if (!updatedLink) {
      return new Response(
        JSON.stringify({
          message: 'Link not found',
          ok: false,
          error: 'No link found with the provided ID'
        }),
        { status: 404, headers: { 'content-type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        message: 'Link updated successfully',
        ok: true,
        data: updatedLink
      }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({
        message: 'Internal server error',
        ok: false,
        error: 'Failed to update link'
      }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }
}
