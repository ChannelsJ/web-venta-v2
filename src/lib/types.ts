export interface AthleteProfile {
  name: string;
  bio: string;
  photo: string;
  disciplines: string[];
  location: string;
  email: string;
  phone?: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    strava?: string;
    twitter?: string;
  };
}

export interface StravaActivity {
  id: number;
  name: string;
  type: "Run" | "Ride" | "Swim" | "Workout" | "Other";
  distance: number; // meters
  moving_time: number; // seconds
  elapsed_time: number; // seconds
  total_elevation_gain: number; // meters
  start_date: string;
  average_speed: number; // m/s
  max_speed: number; // m/s
  average_heartrate?: number;
  max_heartrate?: number;
  suffer_score?: number;
  calories?: number;
  map?: {
    summary_polyline: string;
  };
}

export interface StravaStats {
  totalActivities: number;
  totalDistance: number; // km
  totalTime: number; // hours
  totalElevation: number; // meters
  swimStats: DisciplineStats;
  bikeStats: DisciplineStats;
  runStats: DisciplineStats;
}

export interface DisciplineStats {
  totalDistance: number;
  totalTime: number;
  averagePace: number;
  totalActivities: number;
  longestActivity: number;
  recentTrend: "up" | "down" | "stable";
}

export interface Race {
  id: string;
  name: string;
  date: string;
  location: string;
  type: "sprint" | "olympic" | "half-ironman" | "ironman" | "other";
  distance?: string;
  description?: string;
  registrationUrl?: string;
  status: "upcoming" | "completed" | "in-progress";
  result?: {
    position?: number;
    time?: string;
    category?: string;
  };
}

export interface MediaItem {
  id: string;
  type: "image" | "video" | "youtube" | "instagram" | "facebook";
  url: string;
  thumbnail?: string;
  title: string;
  description?: string;
  date: string;
  category: "race" | "training" | "lifestyle" | "event";
}

export interface Donation {
  amount: number;
  message?: string;
  donorName?: string;
  date: string;
}

export interface WeeklyVolume {
  week: string;
  swim: number;
  bike: number;
  run: number;
}
