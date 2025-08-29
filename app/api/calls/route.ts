import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db, calls } from "@/lib/db";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Validate required fields
    if (!body.outcome) {
      return NextResponse.json(
        { error: "Outcome is required" },
        { status: 400 }
      );
    }

    // Create the call record
    const newCall = await db
      .insert(calls)
      .values({
        userId: user.id,
        company: body.company || null,
        contactName: body.contactName || null,
        hitGatekeeper: body.hitGatekeeper || false,
        passedGatekeeper: body.passedGatekeeper || false,
        spokeToDecisionMaker: body.spokeToDecisionMaker || false,
        bookedMeeting: body.bookedMeeting || false,
        leftVoicemail: body.leftVoicemail || false,
        outcome: body.outcome,
        notes: body.notes || null,
      })
      .returning();

    return NextResponse.json(newCall[0]);
  } catch (error) {
    console.error("Error creating call:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get query parameters for pagination
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = (page - 1) * limit;

    // Get calls for the authenticated user with pagination
    const userCalls = await db
      .select()
      .from(calls)
      .where(eq(calls.userId, user.id))
      .orderBy(calls.timestamp)
      .limit(limit)
      .offset(offset);

    // Get total count for pagination
    const totalCount = await db
      .select({ count: calls.id })
      .from(calls)
      .where(eq(calls.userId, user.id));

    return NextResponse.json({
      calls: userCalls,
      pagination: {
        page,
        limit,
        total: totalCount.length,
        totalPages: Math.ceil(totalCount.length / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching calls:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
