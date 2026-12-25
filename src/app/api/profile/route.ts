import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

const MAX_IMAGE_LENGTH = 450_000;

const sanitizeOptionalText = (value: unknown, maxLength: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLength) : null;
};

const sanitizeImage = (value: unknown): { valid: boolean; value: string | null } => {
  if (value === null || value === undefined || value === "") {
    return { valid: true, value: null };
  }
  if (typeof value !== "string") {
    return { valid: false, value: null };
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: true, value: null };
  }
  if (trimmed.length > MAX_IMAGE_LENGTH) {
    return { valid: false, value: null };
  }

  const isDataImage = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(
    trimmed
  );
  const isHttpUrl = /^https?:\/\/.+/i.test(trimmed);

  if (!isDataImage && !isHttpUrl) {
    return { valid: false, value: null };
  }

  return { valid: true, value: trimmed };
};

/**
 * Updates the authenticated user's profile and logs the change to their activity feed.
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
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!name || name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Name must be between 2 and 80 characters." },
        { status: 400 }
      );
    }

    const imageResult = sanitizeImage(body.image);
    if (!imageResult.valid) {
      return NextResponse.json(
        { error: "Profile image must be a valid image file or http(s) URL under 450KB." },
        { status: 400 }
      );
    }

    const role = sanitizeOptionalText(body.role, 80);
    const timezone = sanitizeOptionalText(body.timezone, 60);
    const bio = sanitizeOptionalText(body.bio, 280);

    const [updatedUser, createdActivity] = await prisma.$transaction([
      prisma.user.update({
        where: { id: session.user.id },
        data: {
          name,
          role,
          timezone,
          bio,
          ...(body.image !== undefined ? { image: imageResult.value } : {}),
        },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
          timezone: true,
          bio: true,
          emailVerified: true,
          createdAt: true,
        },
      }),
      prisma.activityLog.create({
        data: {
          userId: session.user.id,
          title: "Updated personal profile & photo",
          category: "profile",
        },
        select: {
          id: true,
          title: true,
          category: true,
          createdAt: true,
        },
      }),
    ]);

    return NextResponse.json({
      profile: {
        ...updatedUser,
        createdAt: updatedUser.createdAt.toISOString(),
      },
      activity: {
        ...createdActivity,
        createdAt: createdActivity.createdAt.toISOString(),
      },
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
