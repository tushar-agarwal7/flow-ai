// app/(auth)/onboarding/page.tsx
import { Metadata } from "next";
import { OnboardingForm } from "@/components/onboarding/onboarding-form";
import { getSessionUser } from "@/lib/auth/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Onboarding - FlowAI",
  description: "Complete your setup to get started with FlowAI",
};

export default async function OnboardingPage() {
  const sessionUser = await getSessionUser();
  
  if (!sessionUser) {
    redirect("/auth/login");
  }
  
  // Check if user has already completed onboarding
  const user = await prisma.user.findUnique({
    where: { id: sessionUser.id },
    include: { company: true },
  });
  
  if (user?.company?.onboardingCompleted) {
    redirect("/dashboard");
  }
  
  return (
    <div className="min-h-screen py-12 px-4">
      <OnboardingForm />
    </div>
  );
}