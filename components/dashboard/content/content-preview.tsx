// components/dashboard/content/content-preview.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, PenSquare, Check, Download, Share2 } from "lucide-react";
import { toast } from "sonner";

interface ContentPreviewProps {
  content: {
    title?: string;
    content: string;
    imageUrl?: string;
  };
  contentType: string;
}

export function ContentPreview({ content, contentType }: ContentPreviewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(content.content);
  const [editedTitle, setEditedTitle] = useState(content.title || "");
  const [copied, setCopied] = useState(false);

  const handleCopyContent = () => {
    const textToCopy = content.title 
      ? `${content.title}\n\n${content.content}`
      : content.content;
      
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    toast.success("Content copied to clipboard!");
    
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleDownload = () => {
    const textToDownload = content.title 
      ? `${content.title}\n\n${content.content}`
      : content.content;
    
    const blob = new Blob([textToDownload], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${contentType.replace("-", "_")}_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success("Content downloaded successfully!");
  };

  const handleShare = () => {
    // This would typically integrate with sharing APIs
    toast.info("Sharing functionality coming soon!");
  };

  const handleSaveEdit = () => {
    // In a real implementation, this would update the content via API
    setIsEditing(false);
    toast.success("Edits saved!");
  };

  const getPreviewStyle = () => {
    switch (contentType) {
      case "instagram":
        return "max-w-[400px] mx-auto bg-white rounded-xl overflow-hidden";
      case "twitter":
        return "max-w-[500px] mx-auto bg-white rounded-xl border border-gray-200 p-4";
      case "facebook":
        return "max-w-[500px] mx-auto bg-white rounded-xl border border-gray-200";
      case "linkedin":
        return "max-w-[550px] mx-auto bg-white rounded-xl border border-gray-200";
      case "blog-post":
        return "prose prose-purple max-w-none";
      default:
        return "";
    }
  };

  const renderContent = () => {
    if (isEditing) {
      return (
        <div className="space-y-4">
          {content.title !== undefined && (
            <div className="space-y-2">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="edit-content">Content</Label>
            <Textarea
              id="edit-content"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              className="min-h-48 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSaveEdit}
              className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
            >
              Save Changes
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className={getPreviewStyle()}>
        {content.imageUrl && (
          <div className="relative">
            <img 
              src={content.imageUrl} 
              alt="Generated content" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              AI Generated
            </div>
          </div>
        )}
        
        <div className={contentType.includes("instagram") ? "p-4" : ""}>
          {content.title && (
            <h2 className="text-xl font-bold mb-2">{content.title}</h2>
          )}
          <div className="whitespace-pre-line">
            {content.content.split("\n").map((line, index) => (
              <p key={index} className={line === "" ? "my-4" : ""}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-gray-200 shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{isEditing ? "Edit Content" : "Preview"}</h3>
            {!isEditing && (
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1"
                >
                  <PenSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">Edit</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyContent}
                  className="flex items-center gap-1"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="flex items-center gap-1"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="flex items-center gap-1"
                >
                  <Share2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Share</span>
                </Button>
              </div>
            )}
          </div>
          
          <div className={`overflow-auto ${isEditing ? "" : "max-h-[600px]"}`}>
            {renderContent()}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}