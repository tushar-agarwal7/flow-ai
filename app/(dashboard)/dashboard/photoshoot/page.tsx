// app/(dashboard)/dashboard/photoshoot/page.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud } from "lucide-react";
import Link from "next/link";

export default function PhotoshootPage() {
  return (
    <div className="flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Product Photoshoot</h1>
        <p className="text-muted-foreground">
          Transform your product photos into professional marketing images
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Start New Photoshoot</CardTitle>
          <CardDescription>
            Upload your product photos and let AI transform them
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg">
            <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">
              Drag and drop your product photos here
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Supports JPG, PNG, WEBP - max 10MB
            </p>
            <Button>Select Files</Button>
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            AI will generate professional product images in various styles
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon: Advanced Features</CardTitle>
          <CardDescription>
            More powerful AI photoshoot tools in development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>Multiple style presets (Modern, Luxury, Minimal, etc.)</li>
            <li>Custom backgrounds and environment generation</li>
            <li>Product lineup and collection shots</li>
            <li>Multi-angle transformation from a single photo</li>
            <li>Lifestyle and context photography</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}