import { NextRequest, NextResponse } from "next/server";

// Stub — will connect to Supabase later
const waitlist: string[] = [];

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email required" },
        { status: 400 }
      );
    }

    if (waitlist.includes(email)) {
      return NextResponse.json(
        { message: "Already on the list!" },
        { status: 200 }
      );
    }

    waitlist.push(email);
    console.log(`[Waitlist] ${email} — total: ${waitlist.length}`);

    return NextResponse.json(
      { message: "You're on the list! We'll be in touch soon." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
