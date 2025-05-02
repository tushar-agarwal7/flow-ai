"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import Image from 'next/image';
import { generateVideo, getPreviousVideos } from "@/app/actions/video/newVideo";

interface VideoSession {
  id: string;
  productType: string;
  status: string;
  video?: {
    videoUrl: string;
    originalImageUrl: string;
  };
}

interface PreviousVideo {
  id: string;
  videoUrl: string;
  originalImageUrl: string;
  status: string;
  createdAt: Date;
  session: {
    productType: string;
    id: string;
    status: string;
    companyId: string;
    createdAt: Date;
    updatedAt: Date;
  };
}

export default function VideoPage() {
  const [imageData, setImageData] = useState<string>('');
  const [productType, setProductType] = useState<string>('');
  const [productName, setProductName] = useState<string>('');
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [previousVideos, setPreviousVideos] = useState<PreviousVideo[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    loadPreviousVideos();
  }, []);

  const loadPreviousVideos = async () => {
    try {
      const result = await getPreviousVideos();
      if (result.success && result.videos) {
        setPreviousVideos(result.videos);
      }
    } catch (error) {
      console.error("Error loading previous videos:", error);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageData(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateVideo = async () => {
    try {
      setIsLoading(true);
      const result = await generateVideo(imageData, productType, productName);
      if (result.success) {
        setVideoUrl(result.videoUrl);
        await loadPreviousVideos(); // Refresh the list after generating a new video
        toast({
          title: "Success",
          description: "Video generated successfully!",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate video. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Generate Product Video</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image">Product Image</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="productType">Product Type</Label>
            <Input
              id="productType"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              placeholder="e.g., electronics, fashion, food"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="productName">Product Name</Label>
            <Input
              id="productName"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
              disabled={isLoading}
            />
          </div>
          <Button
            onClick={handleGenerateVideo}
            disabled={!imageData || !productType || !productName || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Video'
            )}
          </Button>
        </CardContent>
      </Card>

      {videoUrl && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Video</CardTitle>
          </CardHeader>
          <CardContent>
            <video
              src={videoUrl}
              controls
              className="w-full rounded-lg"
              autoPlay
              loop
            />
          </CardContent>
        </Card>
      )}

      {previousVideos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Generations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {previousVideos.map((video) => (
                <div key={video.id} className="space-y-2">
                  <div className="relative aspect-video">
                    <video
                      src={video.videoUrl}
                      controls
                      className="w-full h-full rounded-lg object-cover"
                    />
                  </div>
                  <div className="text-sm text-gray-500">
                    <p>Type: {video.session.productType}</p>
                    <p>Created: {new Date(video.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
