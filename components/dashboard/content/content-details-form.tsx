// components/dashboard/content/content-details-form.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Sparkles, 
  Target, 
  Users, 
  Palette, 
  Camera, 
  Upload,
  AlignLeft,
  Pencil,
  Layout
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface ContentDetailsFormProps {
  contentType: string;
  onSubmit: (details: any) => void;
}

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
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

// Tone options with visual cues
const toneOptions = [
  { 
    value: "professional", 
    label: "Professional",
    description: "Formal and authoritative tone",
    icon: <FileText className="h-4 w-4" />,
    example: "Our comprehensive solution optimizes operational efficiency...",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  { 
    value: "conversational", 
    label: "Conversational",
    description: "Friendly and approachable tone",
    icon: <Pencil className="h-4 w-4" />,
    example: "Hey there! Let's talk about how we can help you...",
    color: "text-green-600",
    bg: "bg-green-50"
  },
  { 
    value: "persuasive", 
    label: "Persuasive",
    description: "Compelling and action-oriented",
    icon: <Target className="h-4 w-4" />,
    example: "Don't miss this exclusive opportunity to transform your...",
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  { 
    value: "humorous", 
    label: "Humorous",
    description: "Light-hearted and entertaining",
    icon: <Sparkles className="h-4 w-4" />,
    example: "Ready to make your competitors jealous? Here's how...",
    color: "text-purple-600",
    bg: "bg-purple-50"
  }
];

// Length options
const lengthOptions = [
  { 
    value: "short", 
    label: "Short", 
    description: "Concise and to the point",
    wordCount: "50-100 words" 
  },
  { 
    value: "medium", 
    label: "Medium", 
    description: "Balanced length",
    wordCount: "200-300 words" 
  },
  { 
    value: "long", 
    label: "Long", 
    description: "Comprehensive coverage",
    wordCount: "500+ words" 
  }
];

// Image style options
const imageStyleOptions = [
  { value: "modern", label: "Modern & Clean" },
  { value: "vintage", label: "Vintage & Nostalgic" },
  { value: "bold", label: "Bold & Vibrant" },
  { value: "minimalist", label: "Minimalist" },
  { value: "professional", label: "Professional & Corporate" },
  { value: "playful", label: "Playful & Fun" }
];

// Background preview images
const backgroundPreviewImages: Record<string, string> = {  
 "modern": "https://plus.unsplash.com/premium_photo-1673795753320-a9df2df4461e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8",
  "vintage": "https://plus.unsplash.com/premium_photo-1682125731656-76a74c4b7395?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dmludGFnZXxlbnwwfHwwfHx8MA%3D%3D",
  "bold": "https://plus.unsplash.com/premium_photo-1715628114135-516046d1ad06?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Ym9sZHxlbnwwfHwwfHx8MA%3D%3D",
  "minimalist": "https://source.unsplash.com/random/1200x800/?minimalist,white",
  "professional": "https://source.unsplash.com/random/300x200/?business,office",
  "playful": "https://source.unsplash.com/random/300x200/?fun,colorful"
};

export function ContentDetailsForm({ contentType, onSubmit }: ContentDetailsFormProps) {
  const [activeTab, setActiveTab] = useState("content");
  const [formData, setFormData] = useState({
    topic: "",
    tone: "professional",
    length: "medium",
    keywords: "",
    audience: "",
    includeImage: false,
    imageStyle: "modern",
    imagePrompt: "",
    // New fields
    backgroundType: "preset",
    customBackgroundUrl: "",
    textColor: "#ffffff",
    fontSize: 36,
    layoutOption: "center"
  });

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case "blog-post":
        return "Blog Post";
      case "instagram":
        return "Instagram Post";
      case "linkedin":
        return "LinkedIn Post";
      case "twitter":
        return "Twitter Post";
      case "facebook":
        return "Facebook Post";
      case "email":
        return "Email Campaign";
      case "product-description":
        return "Product Description";
      case "ad-copy":
        return "Ad Copy";
      default:
        return type;
    }
  };

  const getPlaceholderText = () => {
    switch (contentType) {
      case "blog-post":
        return "How to Improve Customer Retention";
      case "instagram":
        return "New Product Launch - Summer Collection";
      case "linkedin":
        return "Industry Insights - Future of Remote Work";
      case "twitter":
        return "Quick Tip for Small Business Owners";
      case "facebook":
        return "Customer Success Story - How we helped XYZ";
      case "email":
        return "Special Offer for Loyal Customers";
      case "product-description":
        return "Premium Wireless Headphones";
      case "ad-copy":
        return "Limited Time Offer - 30% Off All Products";
      default:
        return "Enter your content topic";
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, includeImage: checked }));
  };

  const handleToneChange = (value: string) => {
    setFormData((prev) => ({ ...prev, tone: value }));
  };

  const handleLengthChange = (value: string) => {
    setFormData((prev) => ({ ...prev, length: value }));
  };

  const handleImageStyleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, imageStyle: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    onSubmit(formData);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="content" value={activeTab} onValueChange={setActiveTab} className="w-full mb-6">
          <TabsList className="grid grid-cols-2">
            <TabsTrigger value="content" className="flex items-center">
              <AlignLeft className="mr-2 h-4 w-4" />
              Content Details
            </TabsTrigger>
            <TabsTrigger value="visuals" className="flex items-center">
              <Camera className="mr-2 h-4 w-4" />
              Visual Elements
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {activeTab === "content" && (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <Card className="border border-blue-100 bg-blue-50/50 mb-4">
                <CardContent className="pt-4 pb-3 px-4">
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <Sparkles className="h-4 w-4" />
                    <span>Creating a <strong>{getContentTypeLabel(contentType)}</strong></span>
                  </div>
                </CardContent>
              </Card>
              
              <div className="space-y-2">
                <Label htmlFor="topic">What's your topic or main idea?</Label>
                <Textarea
                  id="topic"
                  name="topic"
                  placeholder={getPlaceholderText()}
                  value={formData.topic}
                  onChange={handleChange}
                  className="min-h-24 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  required
                />
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="space-y-2">
              <Label>Tone of voice</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {toneOptions.map((tone) => (
                  <div
                    key={tone.value}
                    className={`border rounded-lg p-3 cursor-pointer transition-all ${
                      formData.tone === tone.value 
                        ? `${tone.bg} border-blue-600 ring-1 ring-blue-300`
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleToneChange(tone.value)}
                  >
                    <div className="flex items-center">
                      <div className={`mr-2 ${tone.color}`}>
                        {tone.icon}
                      </div>
                      <div>
                        <div className="font-medium">{tone.label}</div>
                        <div className="text-xs text-gray-500">{tone.description}</div>
                      </div>
                    </div>
                    <div className={`mt-2 text-xs italic pl-2 border-l-2 border-blue-300`}>
                      "{tone.example}"
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label>Content Length</Label>
              <RadioGroup 
                value={formData.length} 
                onValueChange={handleLengthChange}
                className="flex"
              >
                {lengthOptions.map((option) => (
                  <div key={option.value} className="flex-1">
                    <Label
                      htmlFor={`length-${option.value}`}
                      className={`flex flex-col items-center p-3 border rounded-lg cursor-pointer transition-all ${
                        formData.length === option.value
                          ? 'bg-purple-50 border-purple-200 ring-1 ring-purple-300'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <RadioGroupItem 
                        id={`length-${option.value}`} 
                        value={option.value} 
                        className="sr-only"
                      />
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-gray-500 text-center">{option.description}</span>
                      <span className="text-xs text-purple-600 mt-1">{option.wordCount}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="keywords">Keywords (optional)</Label>
              <Input
                id="keywords"
                name="keywords"
                placeholder="Enter keywords separated by commas"
                value={formData.keywords}
                onChange={handleChange}
                className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <p className="text-xs text-gray-500">
                Add keywords you want to include in your content
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <Label htmlFor="audience">Target Audience (optional)</Label>
              <Input
                id="audience"
                name="audience"
                placeholder="e.g., Small business owners, Tech professionals"
                value={formData.audience}
                onChange={handleChange}
                className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <p className="text-xs text-gray-500">
                Who is this content intended for?
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="pt-4">
              <Button
                type="button"
                onClick={() => setActiveTab("visuals")}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
              >
                Next: Visual Elements
              </Button>
            </motion.div>
          </motion.div>
        )}

        {activeTab === "visuals" && (
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="flex items-center justify-between">
              <div className="flex flex-col">
                <Label htmlFor="include-image" className="mb-1">Include an Image</Label>
                <span className="text-sm text-gray-500">
                  Generate an AI image for your content
                </span>
              </div>
              <Switch
                id="include-image"
                checked={formData.includeImage}
                onCheckedChange={handleSwitchChange}
              />
            </motion.div>

            {formData.includeImage && (
              <>
                <motion.div variants={itemVariants} className="space-y-2">
                  <Label>Image Style</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {imageStyleOptions.map((style) => (
                      <div
                        key={style.value}
                        className={`border rounded-lg p-3 cursor-pointer transition-all ${
                          formData.imageStyle === style.value 
                            ? 'bg-purple-50 border-purple-200 ring-1 ring-purple-300'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => handleImageStyleChange(style.value)}
                      >
                        <div className="text-center">
                          <Palette className={`mx-auto h-5 w-5 mb-1 ${
                            formData.imageStyle === style.value ? 'text-purple-600' : 'text-gray-400'
                          }`} />
                          <div className="font-medium text-sm">{style.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-2">
                  <Label>Background Options</Label>
                  <Tabs defaultValue="preset">
                    <TabsList>
                      <TabsTrigger 
                        value="preset" 
                        onClick={() => setFormData(prev => ({ ...prev, backgroundType: "preset" }))}
                      >
                        <Layout className="mr-2 h-4 w-4" />
                        Preset Backgrounds
                      </TabsTrigger>
                      <TabsTrigger 
                        value="custom" 
                        onClick={() => setFormData(prev => ({ ...prev, backgroundType: "custom" }))}
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Custom Background
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="preset">
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {Object.entries(backgroundPreviewImages).map(([style, imageUrl]) => (
                          <div 
                            key={style}
                            className={`relative aspect-video rounded-md overflow-hidden border-2 cursor-pointer ${
                              formData.imageStyle === style ? "border-purple-500" : "border-transparent"
                            }`}
                            onClick={() => handleImageStyleChange(style)}
                          >
                            <img 
                              src={imageUrl} 
                              alt={style}
                              className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-500/20 to-gray-900/60" />
                            <div className="absolute bottom-2 left-2 text-white text-xs font-medium">
                              {style.charAt(0).toUpperCase() + style.slice(1)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="custom">
                      <div className="space-y-2 mt-2">
                        <Label htmlFor="customBackgroundUrl">Background Image URL</Label>
                        <Input
                          id="customBackgroundUrl"
                          name="customBackgroundUrl"
                          placeholder="https://example.com/image.jpg"
                          value={formData.customBackgroundUrl}
                          onChange={handleChange}
                          className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        />
                        <p className="text-xs text-gray-500">
                          Enter the URL of an image to use as your background
                        </p>
                      </div>
                    </TabsContent>
                  </Tabs>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-2">
                  <Label>Text Styling</Label>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <Label htmlFor="font-size">Font Size</Label>
                        <span className="text-xs text-gray-500">{formData.fontSize}px</span>
                      </div>
                      <Slider
                        id="font-size"
                        min={16}
                        max={72}
                        step={1}
                        value={[formData.fontSize]}
                        onValueChange={(values) => {
                          setFormData(prev => ({
                            ...prev,
                            fontSize: values[0]
                          }));
                        }}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="textColor" className="mb-1">Text Color</Label>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-8 h-8 rounded-full border"
                          style={{ backgroundColor: formData.textColor }}
                        />
                        <Input
                          id="textColor"
                          name="textColor"
                          type="text"
                          value={formData.textColor}
                          onChange={handleChange}
                          placeholder="#ffffff"
                          className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="layout-option" className="mb-1">Text Layout</Label>
                      <Select
                        value={formData.layoutOption} 
                        onValueChange={(value) => {
                          setFormData(prev => ({
                            ...prev,
                            layoutOption: value
                          }));
                        }}
                      >
                        <SelectTrigger id="layout-option">
                          <SelectValue placeholder="Select a layout" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="center">Centered</SelectItem>
                          <SelectItem value="left">Left Aligned</SelectItem>
                          <SelectItem value="right">Right Aligned</SelectItem>
                          <SelectItem value="top">Top Banner</SelectItem>
                          <SelectItem value="bottom">Bottom Banner</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-2">
                  <Label htmlFor="imagePrompt">Image Description (optional)</Label>
                  <Textarea
                    id="imagePrompt"
                    name="imagePrompt"
                    placeholder="Describe what you want in the image"
                    value={formData.imagePrompt}
                    onChange={handleChange}
                    className="min-h-24 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  />
                  <p className="text-xs text-gray-500">
                    Be specific about what you want to see in the image. If left empty, we'll generate something based on your content topic.
                  </p>
                </motion.div>
              </>
            )}

            <motion.div variants={itemVariants} className="pt-4 flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setActiveTab("content")}
                className="sm:flex-1"
              >
                Back to Content Details
              </Button>
              <Button
                type="submit"
                className="sm:flex-1 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
              >
                Generate Content
              </Button>
            </motion.div>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}