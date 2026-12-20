import { NextResponse } from 'next/server';

export async function POST(req) {
  const body = await req.json();

  if(!body.name || !body.message) {
    return NextResponse.json({ message: 'Please provide both name and message' }, { status: 400 });
  }
  return NextResponse.json({ message: `Reading the name: ${body.name} and message: ${body.message} from body (creepy).` }, { status: 201 });
}