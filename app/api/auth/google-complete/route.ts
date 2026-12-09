// app/api/auth/google-complete/route.ts
// Runs after NextAuth finishes the Google OAuth flow: reads the NextAuth JWT,
// issues the app's own "session" cookie and redirects to dashboard/onboarding.
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { signJwtToken } from "@/lib/auth/auth";

export async function GET(request: NextRequest) {
  const loginUrl = new URL("/auth/login?error=GoogleAuthFailed", request.url);

  try {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
    if (!token?.email) {
      return NextResponse.redirect(loginUrl);
    }

    const user = await prisma.user.findUnique({ where: { email: token.email } });
    if (!user) {
      return NextResponse.redirect(loginUrl);
    }

    const sessionToken = await signJwtToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      companyId: user.companyId,
    });

    await prisma.session.create({
      data: {
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    const destination = user.companyId ? "/dashboard" : "/onboarding";
    const response = NextResponse.redirect(new URL(destination, request.url));
    response.cookies.set({
      name: "session",
      value: sessionToken,
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });
    return response;
  } catch (error) {
    console.error("Error completing Google sign-in:", error);
    return NextResponse.redirect(loginUrl);
  }
}
