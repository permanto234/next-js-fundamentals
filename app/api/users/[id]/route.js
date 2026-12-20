import { NextResponse } from "next/server";
import { users } from "../users";

export async function GET(_request, { params }) {
  const { id } = await params;
  const user = users.find((item) => item.id === Number(id));

  if (!user) {
    return NextResponse.json(
      { message: "User not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(user, { status: 200 });
}
