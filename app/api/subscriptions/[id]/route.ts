import { NextResponse } from "next/server";
import { mockSubscriptions } from "@/lib/mock-subscriptions";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const subscription = mockSubscriptions.find((sub) => sub.id === resolvedParams.id);
  if (!subscription) {
    return NextResponse.json(
      { ok: false, error: "Subscription not found" },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true, data: subscription });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  const payload = await request.json();
  return NextResponse.json({
    ok: true,
    data: { ...payload, id: resolvedParams.id },
  });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  return NextResponse.json({ ok: true, id: resolvedParams.id });
}
