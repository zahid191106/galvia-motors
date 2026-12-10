import { NextResponse } from "next/server";
import { adminCookie } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured)
    return NextResponse.json(
      { error: "Admin sign-in is not configured. Set ADMIN_PASSWORD." },
      { status: 503 },
    );
  const { password } = await request.json();
  if (typeof password !== "string" || password !== configured)
    return NextResponse.json(
      { error: "That password is not correct." },
      { status: 401 },
    );
  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookie());
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: "galvia_admin",
    value: "",
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return response;
}
