"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { generateVideo, getGeneratedVideoUrl } from "@/app/actions/videogen/video-generation";
import { toast } from "sonner";

export default function VideoPage() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [generationStatus, setGenerationStatus] = useState<'idle' | 'generating' | 'completed' | 'failed'>('idle');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target?.result as string;
        // Remove the data URL prefix if present
        const base64Data = base64String.split(',')[1] || base64String;
        setImage(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateVideo = async () => {
    if (!image || !prompt) {
      toast.error("Please provide both an image and a prompt");
      return;
    }

    try {
      setLoading(true);
      setGenerationStatus('generating');
      const result = await generateVideo(prompt, image);
      console.log(result);
      
      if (result.status === 'completed' && result.videoId) {
        // Get the video URL
        const url = await getGeneratedVideoUrl(result.videoId);
        setVideoUrl(url);
        setGenerationStatus('completed');
        toast.success("Video generated successfully!");
      } else if (result.status === 'failed') {
        setGenerationStatus('failed');
        toast.error(result.error || "Failed to generate video");
      }
    } catch (error) {
      setGenerationStatus('failed');
      toast.error("Failed to generate video");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Video Generation</h1>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Upload Image</label>
          <Input 
            type="file" 
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Prompt</label>
          <Input 
            type="text" 
            placeholder="Enter your prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full"
          />
        </div>

        <Button 
          onClick={handleGenerateVideo}
          disabled={loading || !image || !prompt}
        >
          {loading ? "Generating..." : "Generate Video"}
        </Button>

        {generationStatus === 'generating' && (
          <div className="mt-4">
            <p className="text-sm text-gray-600">Video generation in progress...</p>
          </div>
        )}

        {generationStatus === 'failed' && (
          <div className="mt-4">
            <p className="text-sm text-red-600">Video generation failed. Please try again.</p>
          </div>
        )}

        {videoUrl && (
          <div className="mt-4">
            <h2 className="text-lg font-semibold mb-2">Generated Video</h2>
            <video 
              src={videoUrl} 
              controls 
              className="w-full max-w-2xl rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
}
