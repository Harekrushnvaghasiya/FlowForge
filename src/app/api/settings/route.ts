import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

/**
 * Updates individual workspace settings (theme, notifications, layout) for the signed-in user.
 */
export async function PATCH(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const data: {
      theme?: string;
      emailNotifications?: boolean;
      weeklyDigest?: boolean;
      compactMode?: boolean;
    } = {};

    if (body.theme === "light" || body.theme === "dark") {
      data.theme = body.theme;
    }
    if (typeof body.emailNotifications === "boolean") {
      data.emailNotifications = body.emailNotifications;
    }
    if (typeof body.weeklyDigest === "boolean") {
      data.weeklyDigest = body.weeklyDigest;
    }
    if (typeof body.compactMode === "boolean") {
      data.compactMode = body.compactMode;
    }

    if (Object.keys(data).length === 0) {
      return NextResponse.json(
        { error: "No valid settings provided." },
        { status: 400 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: session.user.id },
      data,
      select: {
        theme: true,
        emailNotifications: true,
        weeklyDigest: true,
        compactMode: true,
      },
    });

    return NextResponse.json({
      settings: {
        theme: updated.theme === "dark" ? "dark" : "light",
        emailNotifications: updated.emailNotifications,
        weeklyDigest: updated.weeklyDigest,
        compactMode: updated.compactMode,
      },
    });
  } catch (error) {
    console.error("Settings update error:", error);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
