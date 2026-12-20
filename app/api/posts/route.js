import { NextResponse } from "next/server";

const posts = [
  { id: 1, title: "Getting started with Next.js" },
  { id: 2, title: "Building API routes CHANGED" },
  { id: 3, title: "Server and client components" },
];

export async function GET() {
  return NextResponse.json(posts, { status: 200 });
}
