import { NextResponse } from 'next/server';

export async function GET(req) {
  return NextResponse.json({ name: "Elli", age: 100, method: 'GET' });
}