import { NextResponse } from "next/server";
import { analyzeEmail } from "@/lib/gemini";

export async function POST(request: Request) {
  try {
    const { emailText } = await request.json();
    if (!emailText) {
      return NextResponse.json(
        { ok: false, error: "emailText is required" },
        { status: 400 }
      );
    }
    const result = await analyzeEmail(emailText);
    return NextResponse.json({ ok: true, data: result });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Gemini analysis failed" },
      { status: 500 }
    );
  }
}
