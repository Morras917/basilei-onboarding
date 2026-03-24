import { NextRequest, NextResponse } from "next/server";
import { insertSubmission, getAllSubmissions } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate required fields
    if (!body.business_name?.trim()) {
      return NextResponse.json({ error: "Business name is required" }, { status: 400 });
    }
    if (!body.contact_name?.trim()) {
      return NextResponse.json({ error: "Contact name is required" }, { status: 400 });
    }

    const submission = insertSubmission({
      business_name: body.business_name ?? "",
      vat_number: body.vat_number ?? "",
      registration_no: body.registration_no ?? "",
      contact_name: body.contact_name ?? "",
      phone: body.phone ?? "",
      email: body.email ?? "",
      delivery_address: body.delivery_address ?? "",
      recipient_name: body.recipient_name ?? "",
      recipient_phone: body.recipient_phone ?? "",
      recipient_email: body.recipient_email ?? "",
      notes: body.notes ?? "",
      signature: body.signature ?? "",
      sign_date: body.sign_date ?? "",
    });

    return NextResponse.json(submission, { status: 201 });
  } catch (err) {
    console.error("POST /api/submissions error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const submissions = getAllSubmissions();
    return NextResponse.json(submissions);
  } catch (err) {
    console.error("GET /api/submissions error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
