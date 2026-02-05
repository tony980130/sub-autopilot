import { NextResponse } from "next/server";
import { mockSubscriptions } from "@/lib/mock-subscriptions";

export async function GET() {
  return NextResponse.json({ ok: true, data: mockSubscriptions });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const created = {
    ...payload,
    id: `sub_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  return NextResponse.json({ ok: true, data: created }, { status: 201 });
}
