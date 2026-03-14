import { NextRequest, NextResponse } from "next/server";
import { exchangeStravaToken } from "@/lib/strava";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.redirect(new URL("/dashboard?error=strava_denied", request.url));
  }

  if (!code) {
    return NextResponse.redirect(new URL("/dashboard?error=no_code", request.url));
  }

  try {
    const tokenData = await exchangeStravaToken(code);

    // In production, store tokens securely (database, encrypted cookies, etc.)
    const response = NextResponse.redirect(new URL("/dashboard?connected=true", request.url));
    response.cookies.set("strava_access_token", tokenData.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 6, // 6 hours
    });
    response.cookies.set("strava_refresh_token", tokenData.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return response;
  } catch {
    return NextResponse.redirect(new URL("/dashboard?error=token_exchange", request.url));
  }
}
