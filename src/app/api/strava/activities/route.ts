import { NextRequest, NextResponse } from "next/server";
import { getStravaActivities } from "@/lib/strava";

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("strava_access_token")?.value;

  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated with Strava" }, { status: 401 });
  }

  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const perPage = parseInt(searchParams.get("per_page") || "50");

    const activities = await getStravaActivities(accessToken, page, perPage);
    return NextResponse.json(activities);
  } catch {
    return NextResponse.json({ error: "Failed to fetch activities" }, { status: 500 });
  }
}
