import { NextResponse } from 'next/server';

export async function POST(req) {
  const authorization = req.headers.get('authorization');

  if (!authorization?.startsWith('Bearer ')) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();

  if (!validateBody(body)) {
    return NextResponse.json({ message: 'Please provide both name and message' }, { status: 400 });
  }
  return NextResponse.json({ message: `Reading the name: ${body.name} and message: ${body.message} from body (creepy).` }, { status: 201 });
}

function validateBody(body) {
  if (!body.name || !body.message) {
    return false;
  }

  return true;
}