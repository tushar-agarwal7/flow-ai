"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import Image from 'next/image';
import { generateVideo } from "@/actions/video/newVideo";

interface VideoSession {
  id: string;
  productType: string;
  status: string;
  video?: {
    videoUrl: string;
  };
}

export default function VideoPage() {
  const [loading, setLoading] = useState(false);
  const [productType, setProductType] = useState('');
  const [productName, setProductName] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl || !productType || !productName) {
      toast({
        title: 'Error',
        description: 'Please provide an image, product type, and product name',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generateVideo(previewUrl, productType, productName);

      if (result.success) {
        setVideoUrl(result.videoUrl);
        toast({
          title: 'Success',
          description: 'Video generated successfully!',
        });
      }
    } catch (error) {
      console.error("Error generating video:", error);
      toast({
        title: 'Error',
        description: 'Failed to generate video. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold">AI Video Generation</h1>
        <p className="text-muted-foreground">
          Create amazing product videos using AI. Upload an image and provide product details to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="productType">Product Type</Label>
              <Input
                id="productType"
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                placeholder="e.g., Smartphone, Watch, Shoes"
                required
              />
            </div>

            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g., iPhone 15 Pro, Galaxy Watch 6"
                required
              />
            </div>

            <div>
              <Label htmlFor="image">Product Image</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
              />
            </div>

            {previewUrl && (
              <div className="relative h-48 w-full">
                <Image
                  src={previewUrl}
                  alt="Preview"
                  fill
                  className="object-contain"
                />
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Video...
                </>
              ) : (
                'Generate Video'
              )}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          {videoUrl ? (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Generated Video</h2>
              <video
                controls
                className="w-full rounded-lg"
                src={videoUrl}
              />
            </div>
          ) : (
            <div className="text-center text-gray-500">
              Generated video will appear here
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
