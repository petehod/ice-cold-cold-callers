import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db, calls } from "@/lib/db";
import { and, eq, gte } from "drizzle-orm";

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

    // Get date range from query params (default to last 30 days)
    const { searchParams } = new URL(request.url);
    const days = parseInt(searchParams.get("days") || "30");
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get calls for the date range
    const userCalls = await db
      .select()
      .from(calls)
      .where(and(eq(calls.userId, user.id), gte(calls.timestamp, startDate)))
      .orderBy(calls.timestamp);

    // Calculate analytics
    const totalCalls = userCalls.length;
    const callsPerDay: { [key: string]: number } = {};
    const outcomes: { [key: string]: number } = {};
    let meetingsBooked = 0;
    let gatekeeperPasses = 0;
    let gatekeeperAttempts = 0;

    userCalls.forEach((call) => {
      // Group by date
      const date = call.timestamp.toISOString().split("T")[0];
      callsPerDay[date] = (callsPerDay[date] || 0) + 1;

      // Count outcomes
      outcomes[call.outcome] = (outcomes[call.outcome] || 0) + 1;

      // Count meetings booked
      if (call.bookedMeeting) meetingsBooked++;

      // Count gatekeeper attempts and passes
      if (call.hitGatekeeper) {
        gatekeeperAttempts++;
        if (call.passedGatekeeper) gatekeeperPasses++;
      }
    });

    // Calculate gatekeeper pass rate
    const gatekeeperPassRate =
      gatekeeperAttempts > 0
        ? Math.round((gatekeeperPasses / gatekeeperAttempts) * 100)
        : 0;

    // Prepare data for charts
    const callsPerDayData = Object.entries(callsPerDay).map(
      ([date, count]) => ({
        date,
        count,
      })
    );

    const outcomesData = Object.entries(outcomes).map(([outcome, count]) => ({
      outcome,
      count,
    }));

    // Meetings over time (line chart data)
    const meetingsOverTime = userCalls
      .filter((call) => call.bookedMeeting)
      .map((call) => ({
        date: call.timestamp.toISOString().split("T")[0],
        meeting: true,
      }));

    return NextResponse.json({
      totalCalls,
      callsPerDay: callsPerDayData,
      outcomes: outcomesData,
      meetingsOverTime,
      gatekeeperPassRate,
      gatekeeperAttempts,
      gatekeeperPasses,
      meetingsBooked,
    });
  } catch (error) {
    console.error("Error fetching analytics:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
