import { NextResponse } from "next/server";

export async function GET(_request, { params }) {
  const { id } = await params;

  return NextResponse.json({
    userId: id,
    name: "Produkti",
    price: 100,
    description: "En fantastisk produkt lmao",
    method: "GET",
  });
}
