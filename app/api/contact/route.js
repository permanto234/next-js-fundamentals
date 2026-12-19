import { NextResponse } from 'next/server';

export async function POST(req) {
  const body = await req.json();
  return NextResponse.json({ message: `Reading the name: ${body.name} and message: ${body.message} from body (creepy).` }, { status: 201 });
}