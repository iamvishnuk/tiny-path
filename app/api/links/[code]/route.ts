import { connectToMongoDB } from '@/lib/mongoose';
import LinkModel from '@/model/links.model';
import { NextRequest } from 'next/server';

connectToMongoDB();

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const code = (await params).code;
    const deletedLink = await LinkModel.findOneAndDelete({ code });

    if (!deletedLink) {
      return new Response(
        JSON.stringify({
          message: 'Link not found',
          ok: false,
          error: 'No link found with the provided code'
        }),
        { status: 404, headers: { 'content-type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        message: 'Link deleted successfully',
        ok: true,
        data: deletedLink
      }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({
        message: 'Internal server error',
        ok: false,
        error: 'Failed to delete link'
      }),
      { status: 500, headers: { 'content-type': 'application/json' } }
    );
  }
}
