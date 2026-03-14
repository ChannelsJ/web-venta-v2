import { StravaActivity, StravaStats, DisciplineStats } from "./types";

const STRAVA_API_BASE = "https://www.strava.com/api/v3";

export function getStravaAuthUrl(): string {
  const clientId = process.env.NEXT_PUBLIC_STRAVA_CLIENT_ID;
  const redirectUri = process.env.NEXT_PUBLIC_STRAVA_REDIRECT_URI || "http://localhost:3000/api/strava/callback";
  return `https://www.strava.com/oauth/authorize?client_id=${clientId}&response_type=code&redirect_uri=${redirectUri}&scope=activity:read_all&approval_prompt=auto`;
}

export async function exchangeStravaToken(code: string): Promise<{ access_token: string; refresh_token: string }> {
  const res = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.STRAVA_CLIENT_ID,
      client_secret: process.env.STRAVA_CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
    }),
  });
  return res.json();
}

export async function getStravaActivities(accessToken: string, page = 1, perPage = 50): Promise<StravaActivity[]> {
  const res = await fetch(`${STRAVA_API_BASE}/athlete/activities?page=${page}&per_page=${perPage}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error("Failed to fetch Strava activities");
  return res.json();
}

export function calculateStats(activities: StravaActivity[]): StravaStats {
  const swimActivities = activities.filter((a) => a.type === "Swim");
  const bikeActivities = activities.filter((a) => a.type === "Ride");
  const runActivities = activities.filter((a) => a.type === "Run");

  return {
    totalActivities: activities.length,
    totalDistance: activities.reduce((sum, a) => sum + a.distance, 0) / 1000,
    totalTime: activities.reduce((sum, a) => sum + a.moving_time, 0) / 3600,
    totalElevation: activities.reduce((sum, a) => sum + a.total_elevation_gain, 0),
    swimStats: calcDisciplineStats(swimActivities),
    bikeStats: calcDisciplineStats(bikeActivities),
    runStats: calcDisciplineStats(runActivities),
  };
}

function calcDisciplineStats(activities: StravaActivity[]): DisciplineStats {
  if (activities.length === 0) {
    return { totalDistance: 0, totalTime: 0, averagePace: 0, totalActivities: 0, longestActivity: 0, recentTrend: "stable" };
  }

  const totalDistance = activities.reduce((sum, a) => sum + a.distance, 0) / 1000;
  const totalTime = activities.reduce((sum, a) => sum + a.moving_time, 0) / 3600;
  const longestActivity = Math.max(...activities.map((a) => a.distance)) / 1000;

  const sorted = [...activities].sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
  const recentHalf = sorted.slice(0, Math.ceil(sorted.length / 2));
  const olderHalf = sorted.slice(Math.ceil(sorted.length / 2));

  const recentAvg = recentHalf.reduce((sum, a) => sum + a.distance, 0) / recentHalf.length;
  const olderAvg = olderHalf.length > 0 ? olderHalf.reduce((sum, a) => sum + a.distance, 0) / olderHalf.length : recentAvg;

  const trend: "up" | "down" | "stable" = recentAvg > olderAvg * 1.05 ? "up" : recentAvg < olderAvg * 0.95 ? "down" : "stable";

  return {
    totalDistance,
    totalTime,
    averagePace: totalTime > 0 ? totalDistance / totalTime : 0,
    totalActivities: activities.length,
    longestActivity,
    recentTrend: trend,
  };
}

export function formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins}m ${secs}s`;
}

export function formatPace(speedMs: number, type: "Run" | "Ride" | "Swim" | string): string {
  if (speedMs === 0) return "—";
  if (type === "Run") {
    const paceMinPerKm = 1000 / speedMs / 60;
    const mins = Math.floor(paceMinPerKm);
    const secs = Math.round((paceMinPerKm - mins) * 60);
    return `${mins}:${secs.toString().padStart(2, "0")} /km`;
  }
  if (type === "Ride") {
    return `${(speedMs * 3.6).toFixed(1)} km/h`;
  }
  if (type === "Swim") {
    const pacePer100m = 100 / speedMs / 60;
    const mins = Math.floor(pacePer100m);
    const secs = Math.round((pacePer100m - mins) * 60);
    return `${mins}:${secs.toString().padStart(2, "0")} /100m`;
  }
  return `${(speedMs * 3.6).toFixed(1)} km/h`;
}
