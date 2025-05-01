// app/(dashboard)/dashboard/content/page.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContentTypeSelector } from "@/components/dashboard/content/content-type-selector";
import { ContentDetailsForm } from "@/components/dashboard/content/content-details-form";
import { ContentPreview } from "@/components/dashboard/content/content-preview";
import { ContentHistory } from "@/components/dashboard/content/content-history";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import { FileText, Image as ImageIcon, RefreshCw, CheckCircle } from "lucide-react";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

export default function ContentGeneratorPage() {
  const [activeTab, setActiveTab] = useState("create");
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{
    title?: string;
    content: string;
    imageUrl?: string;
  } | null>(null);
  const [contentDetails, setContentDetails] = useState({
    topic: "",
    tone: "professional",
    length: "medium",
    keywords: "",
    audience: "",
    includeImage: false,
    imageStyle: "modern",
    imagePrompt: ""
  });

  const router = useRouter();

  // Reset form when content type changes
  useEffect(() => {
    setCurrentStep(1);
    setGeneratedContent(null);
    setContentDetails({
      topic: "",
      tone: "professional",
      length: "medium",
      keywords: "",
      audience: "",
      includeImage: false,
      imageStyle: "modern",
      imagePrompt: ""
    });
  }, [selectedType]);

  const handleTypeSelect = (type: string) => {
    setSelectedType(type);
    setCurrentStep(2);
  };

  const handleDetailsSubmit = async (details: any) => {
    setContentDetails(details);
    setCurrentStep(3);
    setIsGenerating(true);

    try {
      // Generate content based on user inputs
      const response = await fetch("/api/dashboard/content-generator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contentType: selectedType,
          ...details
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate content");
      }

      const data = await response.json();
      setGeneratedContent(data);
      toast.success("Content generated successfully!");
    } catch (error) {
      console.error("Error generating content:", error);
      toast.error("Failed to generate content. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/dashboard/content-generator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contentType: selectedType,
          ...contentDetails,
          regenerate: true
        })
      });

      if (!response.ok) {
        throw new Error("Failed to regenerate content");
      }

      const data = await response.json();
      setGeneratedContent(data);
      toast.success("Content regenerated!");
    } catch (error) {
      console.error("Error regenerating content:", error);
      toast.error("Failed to regenerate content. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveContent = async () => {
    if (!generatedContent) return;

    try {
      const response = await fetch("/api/dashboard/content-items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type: selectedType,
          title: generatedContent.title || `${selectedType} - ${new Date().toLocaleString()}`,
          content: generatedContent.content,
          imageUrl: generatedContent.imageUrl,
          metadata: contentDetails
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save content");
      }

      toast.success("Content saved successfully!");
      
      // Reset and go back to start
      setCurrentStep(1);
      setSelectedType("");
      setGeneratedContent(null);
      setActiveTab("history");
    } catch (error) {
      console.error("Error saving content:", error);
      toast.error("Failed to save content. Please try again.");
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-2xl font-bold mb-6">Select Content Type</h2>
            <ContentTypeSelector onSelect={handleTypeSelect} />
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center mb-6">
              <Button 
                variant="ghost" 
                onClick={() => setCurrentStep(1)}
                className="mr-2"
              >
                ←
              </Button>
              <h2 className="text-2xl font-bold">Content Details</h2>
            </div>
            <ContentDetailsForm 
              contentType={selectedType} 
              onSubmit={handleDetailsSubmit} 
            />
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="flex items-center mb-6">
              <Button 
                variant="ghost" 
                onClick={() => setCurrentStep(2)}
                className="mr-2"
              >
                ←
              </Button>
              <h2 className="text-2xl font-bold">Generated Content</h2>
            </div>
            
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center p-12">
                <div className="rounded-full bg-purple-100 p-4 mb-4">
                  <RefreshCw className="h-8 w-8 text-purple-600 animate-spin" />
                </div>
                <h3 className="text-lg font-medium mb-2">Generating amazing content...</h3>
                <p className="text-gray-500 text-center max-w-md">
                  Our AI is crafting content tailored to your brand. This may take a moment.
                </p>
              </div>
            ) : generatedContent ? (
              <div className="space-y-6">
                <ContentPreview 
                  content={generatedContent} 
                  contentType={selectedType} 
                />
                
                <div className="flex flex-wrap gap-3 mt-6">
                  <Button onClick={handleRegenerate} variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                  </Button>
                  <Button onClick={handleSaveContent} className="gap-2 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Save Content
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-12">
                <p className="text-gray-500">Something went wrong. Please try again.</p>
                <Button 
                  variant="outline" 
                  onClick={() => setCurrentStep(2)}
                  className="mt-4"
                >
                  Go Back
                </Button>
              </div>
            )}
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Generator</h1>
        <p className="text-muted-foreground">
          Create professional marketing content for your business
        </p>
      </div>

      <Tabs 
        defaultValue="create" 
        value={activeTab} 
        onValueChange={setActiveTab}
        className="w-full"
      >
        <TabsList>
          <TabsTrigger value="create" className="flex items-center">
            <FileText className="mr-2 h-4 w-4" />
            Create Content
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center">
            <ImageIcon className="mr-2 h-4 w-4" />
            Content History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="pt-4">
          <Card>
            <CardContent className="pt-6">
              {renderCurrentStep()}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="pt-4">
          <ContentHistory onEditContent={(content) => {
            // Handle edit functionality
            router.push(`/dashboard/content/edit/${content.id}`);
          }} />
        </TabsContent>
      </Tabs>
    </div>
  );
}