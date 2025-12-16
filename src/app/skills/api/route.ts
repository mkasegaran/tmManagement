import { NextResponse } from "next/server";
import { getUsers, createUser } from "@/services/userService";

export async function GET() {
  return NextResponse.json(await getUsers());
}

export async function POST(req: Request) {
  const body = await req.json();
  const newUser = await createUser(body);
  return NextResponse.json(newUser);
}
