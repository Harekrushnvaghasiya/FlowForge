import prisma from "@/lib/prisma";

export type ThemeMode = "light" | "dark";

export interface DashboardProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: string | null;
  timezone: string | null;
  bio: string | null;
  emailVerified: boolean;
  createdAt: string;
}

export interface DashboardSettings {
  theme: ThemeMode;
  emailNotifications: boolean;
  weeklyDigest: boolean;
  compactMode: boolean;
}

export interface DashboardActivityItem {
  id: string;
  title: string;
  category: string;
  createdAt: string;
}

export interface DashboardStats {
  profileCompletion: number;
  activeSessions: number;
  totalActivities: number;
  daysActive: number;
}

export interface DashboardData {
  profile: DashboardProfile;
  settings: DashboardSettings;
  stats: DashboardStats;
  activities: DashboardActivityItem[];
}

/**
 * Fetches personalized profile, settings, stats, and activity feed for the authenticated user.
 */
export async function getUserDashboardData(
  userId: string
): Promise<DashboardData | null> {
  const now = new Date();

  const [user, activeSessions, totalActivities, activities] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        timezone: true,
        bio: true,
        theme: true,
        emailNotifications: true,
        weeklyDigest: true,
        compactMode: true,
        emailVerified: true,
        createdAt: true,
      },
    }),
    prisma.session.count({
      where: {
        userId,
        expiresAt: { gt: now },
      },
    }),
    prisma.activityLog.count({
      where: { userId },
    }),
    prisma.activityLog.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        title: true,
        category: true,
        createdAt: true,
      },
    }),
  ]);

  if (!user) {
    return null;
  }

  const profileFields = [user.name, user.role, user.timezone, user.bio];
  const filledCount = profileFields.filter(
    (field) => typeof field === "string" && field.trim().length > 0
  ).length;
  const profileCompletion = Math.round((filledCount / profileFields.length) * 100);

  const msPerDay = 1000 * 60 * 60 * 24;
  const daysActive = Math.max(
    1,
    Math.floor((now.getTime() - user.createdAt.getTime()) / msPerDay) + 1
  );

  return {
    profile: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      role: user.role,
      timezone: user.timezone,
      bio: user.bio,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt.toISOString(),
    },
    settings: {
      theme: user.theme === "dark" ? "dark" : "light",
      emailNotifications: user.emailNotifications,
      weeklyDigest: user.weeklyDigest,
      compactMode: user.compactMode,
    },
    stats: {
      profileCompletion,
      activeSessions,
      totalActivities,
      daysActive,
    },
    activities: activities.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    })),
  };
}
