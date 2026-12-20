import { NextResponse } from "next/server";
import { users } from "./users";

export async function GET() {
  return NextResponse.json(users, { status: 200 });
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!validateName(name)) {
    return NextResponse.json(
      { message: "Name is required" },
      { status: 400 }
    );
  }

  if (!validateEmail(email)) {
    return NextResponse.json(
      { message: "A valid email is required" },
      { status: 400 }
    );
  }

  const id = users.reduce((highest, user) => Math.max(highest, user.id), 0) + 1;
  const user = { id, name, email };

  users.push(user);

  return NextResponse.json(user, { status: 201 });
}

function validateName(name) {
  return typeof name === "string" && name.trim().length > 0;
}

function validateEmail(email) {
  if (typeof email !== "string") {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
