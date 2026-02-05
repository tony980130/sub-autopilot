import { NextResponse } from "next/server";
import { scanGmail } from "@/lib/gmail";

export async function POST() {
  try {
    const result = await scanGmail();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to scan Gmail." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return POST();
}
