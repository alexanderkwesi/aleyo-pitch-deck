// api/waitlist/route.ts
import { NextResponse } from "next/server";

type WaitlistPayload = {
  name: string;
  email: string;
  company?: string;
};

export async function POST(req: Request) {
  try {
    const body: WaitlistPayload = await req.json();
    const { name, email, company } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { message: "Name and email are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    // TODO: Save to database here
    const entry = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company?.trim() || null,
      joinedAt: new Date().toISOString(),
    };

    console.log("New waitlist entry:", entry);

    return NextResponse.json({
      success: true,
      message: "Added successfully",
    });
  } catch {
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}