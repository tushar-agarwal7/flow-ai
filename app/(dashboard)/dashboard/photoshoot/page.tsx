// app/(dashboard)/dashboard/photoshoot/page.tsx
'use client';

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCloud, Image as ImageIcon, CheckCircle2, X } from "lucide-react";
import { createPhotographySession, selectImage, getPreviousPhotographySessions } from "@/app/actions/product-photography";
import { useToast } from "@/components/ui/use-toast";
import Image from "next/image";
import Masonry from 'react-masonry-css';

const PRODUCT_TYPES = [
  "electronics",
  "fashion",
  "food",
  "furniture",
  "jewelry",
  "cosmetics",
  "sports",
  "toys"
];

const PHOTOGRAPHY_STYLES = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean white background with perfect lighting",
    icon: "🎨"
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    description: "Natural setting with contextual elements",
    icon: "🌿"
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "Premium lighting and sophisticated styling",
    icon: "💎"
  },
  {
    id: "studio",
    name: "Studio",
    description: "Professional studio quality with controlled lighting",
    icon: "📸"
  }
];

export default function PhotoshootPage() {
  const [step, setStep] = useState(0);
  const [productType, setProductType] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const [previousSessions, setPreviousSessions] = useState<any[]>([]);
  const [prevLoading, setPrevLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState<any>(null);
  const [showOriginal, setShowOriginal] = useState<string | null>(null);
  const holdTimeout = useRef<NodeJS.Timeout | null>(null);
  const [dynamicText, setDynamicText] = useState('Generating your stunning product photos...');

  // Fetch previous generations
  useEffect(() => {
    setPrevLoading(true);
    getPreviousPhotographySessions().then(res => {
      if (res.success) setPreviousSessions(res.sessions || []);
      setPrevLoading(false);
    });
  }, []);

  // Dynamic loading text
  useEffect(() => {
    if (!loading) return;
    const texts = [
      'Generating your stunning product photos...',
      'Applying professional lighting and backgrounds...',
      'Crafting the perfect marketing image...',
      'Almost there! Polishing your product shot...'
    ];
    let i = 0;
    const interval = setInterval(() => {
      setDynamicText(texts[i % texts.length]);
      i++;
    }, 1800);
    return () => clearInterval(interval);
  }, [loading]);

  // Masonry grid breakpoints
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image || !productType || !selectedStyle) return;

    setLoading(true);
    try {
      const result = await createPhotographySession(
        productType,
        selectedStyle as any,
        image
      );

      if (result.success) {
        console.log(result);
        setStep(4);
        // Use the returned Cloudinary URLs
        setGeneratedImages(result.images.map(img => ({
          id: img.id,
          url: img.url
        })));
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate images. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectImage = async (imageId: string) => {
    try {
      await selectImage(imageId);
      toast({
        title: "Success",
        description: "Image selected successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to select image",
        variant: "destructive"
      });
    }
  };

  // Modal open/close
  const openModal = (img: any) => {
    setModalImage(img);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalImage(null);
  };

  // Hold to show original
  const handleHoldStart = (originalUrl: string) => {
    holdTimeout.current = setTimeout(() => setShowOriginal(originalUrl), 350);
  };
  const handleHoldEnd = () => {
    if (holdTimeout.current) clearTimeout(holdTimeout.current);
    setShowOriginal(null);
  };

  // Add event listener for Escape key to close modal
  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <div className="flex flex-col space-y-6">
      {/* Previous Generations Section (show only if not in photoshoot steps) */}
      {step === 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold tracking-tight">AI Product Photoshoot</h1>
            <Button
              className="px-6 py-2 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:scale-105 transition-transform"
              onClick={() => setStep(1)}
            >
              + Start New Photoshoot
            </Button>
          </div>
          <p className="text-muted-foreground mb-6">
            Transform your product photos into professional marketing images
          </p>
          <div>
            {prevLoading ? (
              <div className="w-full flex justify-center py-12 animate-pulse text-xl text-muted-foreground">Loading your previous masterpieces...</div>
            ) : previousSessions.length === 0 ? (
              <div className="w-full flex justify-center py-12 text-muted-foreground">No previous photoshoots yet. Start your first one!</div>
            ) : (
              <Masonry
                breakpointCols={breakpointColumnsObj}
                className="flex gap-6"
                columnClassName="masonry-column flex flex-col gap-6"
              >
                {previousSessions.map(session => session.images.map((img: any) => (
                  <motion.div
                    key={img.id}
                    className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer bg-background"
                    whileHover={{ scale: 1.03 }}
                    onClick={() => openModal({ ...img, session })}
                    onMouseDown={() => handleHoldStart(img.originalUrl)}
                    onMouseUp={handleHoldEnd}
                    onMouseLeave={handleHoldEnd}
                    onTouchStart={() => handleHoldStart(img.originalUrl)}
                    onTouchEnd={handleHoldEnd}
                  >
                    <Image
                      src={showOriginal === img.originalUrl ? img.originalUrl : img.generatedUrls[0]}
                      alt="Generated product"
                      width={400}
                      height={400}
                      className={`object-cover w-full aspect-square transition-all duration-300 ${showOriginal === img.originalUrl ? 'grayscale blur-sm' : ''}`}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 flex flex-col gap-1">
                      <span className="text-white font-semibold text-lg capitalize">{session.productType}</span>
                      <span className="text-xs text-white/80">{session.style}</span>
                    </div>
                  </motion.div>
                )))}
              </Masonry>
            )}
          </div>
        </div>
      )}

      {/* Modal for image analysis */}
      {modalOpen && modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
        >
          <div
            className="bg-background rounded-xl shadow-2xl p-0 max-w-lg w-full relative flex flex-col max-h-[90vh] overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <button className="absolute top-3 right-3 text-muted-foreground hover:text-foreground z-10" onClick={closeModal}>
              <X className="w-6 h-6" />
            </button>
            <div className="overflow-y-auto p-6 flex-1 flex flex-col items-center">
              <Image
                src={modalImage.generatedUrls ? modalImage.generatedUrls[0] : modalImage.url}
                alt="Generated product large"
                width={500}
                height={500}
                className="object-contain w-full rounded-lg mb-4"
              />
              <div className="space-y-2 w-full">
                <div className="font-bold text-lg capitalize">{modalImage.session?.productType}</div>
                <div className="text-sm text-muted-foreground">Style: {modalImage.session?.style}</div>
                <div className="text-xs text-muted-foreground break-all">Session ID: {modalImage.session?.id}</div>
                <div className="text-xs text-muted-foreground">Created: {new Date(modalImage.session?.createdAt).toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Photoshoot Steps (existing UI) - only show if step !== 0 */}
      <AnimatePresence mode="wait">
        {step !== 0 && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Select Product Type</CardTitle>
                  <CardDescription>
                    Choose the type of product you want to photograph
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {PRODUCT_TYPES.map((type) => (
                      <Button
                        key={type}
                        variant={productType === type ? "default" : "outline"}
                        className="h-24 flex flex-col gap-2"
                        onClick={() => setProductType(type)}
                      >
                        <span className="text-2xl">
                          {type === "electronics" && "📱"}
                          {type === "fashion" && "👕"}
                          {type === "food" && "🍽️"}
                          {type === "furniture" && "🪑"}
                          {type === "jewelry" && "💍"}
                          {type === "cosmetics" && "💄"}
                          {type === "sports" && "⚽"}
                          {type === "toys" && "🧸"}
                        </span>
                        <span className="capitalize">{type}</span>
                      </Button>
                    ))}
                  </div>
                  {productType && (
                    <div className="mt-4 flex justify-end">
                      <Button onClick={() => setStep(2)}>Next</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Choose Photography Style</CardTitle>
                    <CardDescription>
                      Select the style you want for your product photos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {PHOTOGRAPHY_STYLES.map((style) => (
                        <Button
                          key={style.id}
                          variant={selectedStyle === style.id ? "default" : "outline"}
                          className="h-32 flex flex-col gap-2"
                          onClick={() => setSelectedStyle(style.id)}
                        >
                          <span className="text-3xl">{style.icon}</span>
                          <span className="font-semibold">{style.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {style.description}
                          </span>
                        </Button>
                      ))}
                    </div>
                    {selectedStyle && (
                      <div className="mt-4 flex justify-end">
                        <Button onClick={() => setStep(3)}>Next</Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Product Image</CardTitle>
                    <CardDescription>
                      Upload a clear photo of your product
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-lg">
                      {image ? (
                        <div className="relative w-full max-w-md aspect-square">
                          <Image
                            src={image}
                            alt="Uploaded product"
                            fill
                            className="object-contain rounded-lg"
                          />
                          <Button
                            variant="outline"
                            className="absolute top-2 right-2"
                            onClick={() => setImage(null)}
                          >
                            Change
                          </Button>
                        </div>
                      ) : (
                        <>
                          <UploadCloud className="h-12 w-12 text-muted-foreground mb-4" />
                          <p className="text-muted-foreground mb-2">
                            Drag and drop your product photo here
                          </p>
                          <p className="text-xs text-muted-foreground mb-4">
                            Supports JPG, PNG, WEBP - max 10MB
                          </p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label htmlFor="image-upload">
                            <Button asChild>
                              <span>Select File</span>
                            </Button>
                          </label>
                        </>
                      )}
                    </div>
                    {image && (
                      <div className="mt-4 flex justify-end">
                        <Button onClick={handleGenerate} disabled={loading}>
                          {loading ? "Generating..." : "Generate Images"}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
                {loading && (
                  <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/60">
                    <div className="w-24 h-24 border-8 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                    <div className="text-2xl font-bold text-white animate-pulse">{dynamicText}</div>
                  </div>
                )}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Generated Images</CardTitle>
                    <CardDescription>
                      Select the images you want to keep
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {loading ? (
                        // Loading skeleton
                        Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-muted animate-pulse">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                          </div>
                        ))
                      ) : generatedImages.length > 0 ? (
                        // Generated images
                        generatedImages.map((img) => (
                          <div key={img.id} className="relative group">
                            <div className="relative aspect-square rounded-lg overflow-hidden">
                              <Image
                                src={img.url}
                                alt="Generated product"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Button
                                  variant="secondary"
                                  onClick={() => handleSelectImage(img.id)}
                                >
                                  <CheckCircle2 className="w-4 h-4 mr-2" />
                                  Select
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        // No images state
                        <div className="col-span-full text-center py-8">
                          <p className="text-muted-foreground">No images generated yet</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}