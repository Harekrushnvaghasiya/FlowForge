import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const ALLOWED_CATEGORIES = new Set(["workspace", "automation", "security", "profile"]);

/**
 * Creates a new personal activity entry for the authenticated user.
 */
export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const rawCategory = typeof body.category === "string" ? body.category.trim().toLowerCase() : "workspace";
    const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : "workspace";

    if (!title || title.length > 160) {
      return NextResponse.json(
        { error: "Activity note must be between 1 and 160 characters." },
        { status: 400 }
      );
    }

    const activity = await prisma.activityLog.create({
      data: {
        userId: session.user.id,
        title,
        category,
      },
      select: {
        id: true,
        title: true,
        category: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        activity: {
          ...activity,
          createdAt: activity.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Activity creation error:", error);
    return NextResponse.json(
      { error: "Failed to log activity." },
      { status: 500 }
    );
  }
}
