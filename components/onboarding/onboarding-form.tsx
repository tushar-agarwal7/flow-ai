// components/onboarding/onboarding-form.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CompanyBasicsForm } from "./company-basics-form";
import { BrandProfileForm } from "./brand-profile-form";
import { ContextCollectionForm } from "./context-collection-form";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type OnboardingStep = "company-basics" | "brand-profile" | "context-collection";

interface OnboardingData {
  companyBasics: {
    name: string;
    website: string;
    industry: string;
    size: string;
    fundingStage: string;
  };
  brandProfile: {
    logo: File | null;
    primaryColor: string;
    missionStatement: string;
    targetAudience: string;
  };
  contextCollection: {
    documents: File[];
    socialAccounts: string[];
    productDescriptions: string;
    sellingPoints: string;
  };
}

const INITIAL_DATA: OnboardingData = {
  companyBasics: {
    name: "",
    website: "",
    industry: "",
    size: "",
    fundingStage: "",
  },
  brandProfile: {
    logo: null,
    primaryColor: "#8b5cf6",
    missionStatement: "",
    targetAudience: "",
  },
  contextCollection: {
    documents: [],
    socialAccounts: [],
    productDescriptions: "",
    sellingPoints: "",
  },
};

export function OnboardingForm() {
  const [step, setStep] = useState<OnboardingStep>("company-basics");
  const [data, setData] = useState<OnboardingData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    // Update progress based on current step
    if (step === "company-basics") setProgress(33);
    if (step === "brand-profile") setProgress(66);
    if (step === "context-collection") setProgress(100);
  }, [step]);

  function updateData(stepId: keyof OnboardingData, fields: Partial<OnboardingData[keyof OnboardingData]>) {
    setData(prev => ({
      ...prev,
      [stepId]: {
        ...prev[stepId],
        ...fields,
      },
    }));
  }

  function nextStep() {
    if (step === "company-basics") {
      if (!data.companyBasics.name || !data.companyBasics.industry) {
        toast.error("Please fill in required fields");
        return;
      }
      setStep("brand-profile");
    } else if (step === "brand-profile") {
      setStep("context-collection");
    }
  }

  function prevStep() {
    if (step === "brand-profile") setStep("company-basics");
    else if (step === "context-collection") setStep("brand-profile");
  }

  async function onSubmit() {
    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      
      // Add company basics data
      formData.append('companyBasics', JSON.stringify(data.companyBasics));
      
      // Add brand profile data (except logo)
      formData.append('brandProfile', JSON.stringify({
        primaryColor: data.brandProfile.primaryColor,
        missionStatement: data.brandProfile.missionStatement,
        targetAudience: data.brandProfile.targetAudience,
      }));
      
      // Add context collection data (except documents)
      formData.append('contextCollection', JSON.stringify({
        socialAccounts: data.contextCollection.socialAccounts,
        productDescriptions: data.contextCollection.productDescriptions,
        sellingPoints: data.contextCollection.sellingPoints,
      }));
      
      // Add logo if exists
      if (data.brandProfile.logo) {
        formData.append('logo', data.brandProfile.logo);
      }
      
      // Add documents
      data.contextCollection.documents.forEach((doc, index) => {
        formData.append(`document-${index}`, doc);
      });

      const response = await fetch("/api/onboarding", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to complete onboarding");
      }

      toast.success("Onboarding completed successfully");
      
      // Redirect to dashboard after successful onboarding
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Onboarding error:", error);
      toast.error("Failed to complete onboarding. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-center mb-6">
          <div className="h-12 w-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center">
            <span className="text-white font-bold text-xl">M</span>
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2 text-center">Complete Your Setup</h1>
        <p className="text-gray-600 text-center">
          Let's gather some information to help personalize your AI marketing experience.
        </p>
        
        <div className="mt-8 mb-2 flex justify-between">
          <div className="flex items-center space-x-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
              step === "company-basics" ? "bg-purple-600 text-white" : 
              (progress >= 33 ? "bg-green-500 text-white" : "border-2 border-gray-300 text-gray-400")
            }`}>
              {progress > 33 ? <CheckCircle className="h-5 w-5" /> : "1"}
            </div>
            <span className={`text-sm font-medium ${
              step === "company-basics" ? "text-gray-900" : 
              (progress >= 33 ? "text-gray-700" : "text-gray-500")
            }`}>Company</span>
          </div>
          
          <div className="w-12 h-0.5 mt-4 bg-gray-200 relative">
            <div 
              className="absolute inset-0 bg-purple-600 transition-all duration-300" 
              style={{ width: progress >= 33 ? "100%" : "0%" }}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
              step === "brand-profile" ? "bg-purple-600 text-white" : 
              (progress >= 66 ? "bg-green-500 text-white" : "border-2 border-gray-300 text-gray-400")
            }`}>
              {progress > 66 ? <CheckCircle className="h-5 w-5" /> : "2"}
            </div>
            <span className={`text-sm font-medium ${
              step === "brand-profile" ? "text-gray-900" : 
              (progress >= 66 ? "text-gray-700" : "text-gray-500")
            }`}>Brand</span>
          </div>
          
          <div className="w-12 h-0.5 mt-4 bg-gray-200 relative">
            <div 
              className="absolute inset-0 bg-purple-600 transition-all duration-300" 
              style={{ width: progress >= 66 ? "100%" : "0%" }}
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
              step === "context-collection" ? "bg-purple-600 text-white" : 
              (progress >= 100 ? "bg-green-500 text-white" : "border-2 border-gray-300 text-gray-400")
            }`}>
              {progress >= 100 && isSubmitting ? <CheckCircle className="h-5 w-5" /> : "3"}
            </div>
            <span className={`text-sm font-medium ${
              step === "context-collection" ? "text-gray-900" : "text-gray-500"
            }`}>Content</span>
          </div>
        </div>
        
        <Progress value={progress} className="mt-2 h-2" />
      </div>

      <Card className="border border-gray-100 shadow-md overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-100">
          <CardTitle>
            {step === "company-basics" && "Company Basics"}
            {step === "brand-profile" && "Brand Profile"}
            {step === "context-collection" && "Context Collection"}
          </CardTitle>
        </CardHeader>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CardContent className="pt-6">
              {step === "company-basics" && (
                <CompanyBasicsForm
                  data={data.companyBasics}
                  updateData={(fields) => updateData("companyBasics", fields)}
                />
              )}
              {step === "brand-profile" && (
                <BrandProfileForm
                  data={data.brandProfile}
                  updateData={(fields) => updateData("brandProfile", fields)}
                />
              )}
              {step === "context-collection" && (
                <ContextCollectionForm
                  data={data.contextCollection}
                  updateData={(fields) => updateData("contextCollection", fields)}
                />
              )}
            </CardContent>
          </motion.div>
        </AnimatePresence>
        
        <CardFooter className="flex justify-between py-4 px-6 border-t border-gray-100 bg-gray-50">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={step === "company-basics" || isSubmitting}
            className="flex items-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          
          {step !== "context-collection" ? (
            <Button 
              onClick={nextStep} 
              disabled={isSubmitting}
              className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 flex items-center"
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button 
              onClick={onSubmit} 
              disabled={isSubmitting}
              className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
            >
              {isSubmitting ? "Setting Up Your Account..." : "Complete Setup"}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}