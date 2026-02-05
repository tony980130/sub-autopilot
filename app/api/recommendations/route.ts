import { NextResponse } from "next/server";
import { generateRecommendations } from "@/lib/gemini";
import { mockSubscriptions } from "@/lib/mock-subscriptions";

export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => ({}));
    const subscriptions = payload.subscriptions || mockSubscriptions;
    const recommendations = await generateRecommendations(subscriptions);
    return NextResponse.json({ ok: true, data: recommendations });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Recommendations failed" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const recommendations = await generateRecommendations(mockSubscriptions);
    return NextResponse.json({ ok: true, data: recommendations });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: "Recommendations failed" },
      { status: 500 }
    );
  }
}
