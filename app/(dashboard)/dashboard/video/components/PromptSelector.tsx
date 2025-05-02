import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const prompts = [
  {
    id: 0,
    title: '360° Rotation',
    description: 'Professional product showcase with smooth rotation and cinematic lighting',
    prompt: `[360-degree rotation, cinematic lighting, professional product showcase] A premium {productType} called "{productName}" is displayed on a sleek turntable in a modern studio. [Truck left, smooth orbit] The camera circles the product, revealing every angle and detail with precision. [Close-up, rack focus] Highlights shift across the surface, emphasizing texture, material, and craftsmanship. [Pull out, tilt up] The product stands out against a soft gradient background that complements its color palette. Professional lighting casts dynamic shadows and subtle reflections, creating an aspirational, high-end feel designed for ecommerce presentation.`
  },
  {
    id: 1,
    title: 'Hero Shot',
    description: 'Dramatic centerpiece presentation with atmospheric lighting',
    prompt: `[Hero shot, cinematic lighting, professional product showcase] The {productType} "{productName}" is centered on a pedestal in a dark studio. [Slow zoom in, top-down light beam] Beams of light highlight its contours as mist or haze adds atmosphere. [Macro close-up] The camera glides over the surface, capturing fine details like texture and logo. [Final wide shot] The product stands bold and commanding against a minimal backdrop, exuding power and luxury.`
  },
  {
    id: 2,
    title: 'Exploded View',
    description: 'Technical showcase revealing internal components and assembly',
    prompt: `[Exploded view, cinematic reveal, technical showcase] The {productType} "{productName}" floats in mid-air. [Slow pull apart] Components separate smoothly, revealing the internal parts in mid-rotation. [Focus shift] Camera pans across layers, highlighting engineering and craftsmanship. [Reassembly shot] Parts lock back into place with a satisfying snap, finishing on a polished hero shot under soft studio lighting.`
  },
  {
    id: 3,
    title: 'Lifestyle Context',
    description: 'Blend of real-world usage and studio presentation',
    prompt: `[Lifestyle + studio blend, cinematic product demo] The {productName} {productType} is shown in real-world use: [handheld, worn, or placed] by a person in a stylish environment. [Match cut] Transition to a studio shot with controlled lighting to highlight the product's design. [Slow motion details] Focus on material, buttons, or mechanisms. [Final scene] Returns to lifestyle use, capturing aspirational mood and brand feel.`
  },
  {
    id: 4,
    title: 'Macro Detail',
    description: 'Ultra-close focus on textures and fine details',
    prompt: `[Macro cinematic shots, texture focus] The camera glides ultra-close over the {productType} "{productName}". [Raking light] brings out fine surface details like stitching, metal grain, or embossing. [Shallow depth of field] blurs the background for an intimate feel. [Slow pan and tilt] across logos, buttons, and edge profiles. [Final pullback] reveals the full product glowing under soft studio lights.`
  },
  {
    id: 5,
    title: 'Liquid Interaction',
    description: 'Dynamic water effects and slow-motion splashes',
    prompt: `[Liquid dynamics, cinematic splash effects] The {productType} "{productName}" is placed in a studio where water droplets or mist interact with it. [High-speed camera] captures droplets splashing off surfaces in slow motion. [Macro lens] focuses on water beading and rolling over textures. [Final wide shot] shows the product standing resilient, with droplets glistening under dramatic lighting.`
  },
  {
    id: 6,
    title: 'Material Transformation',
    description: 'Visual effects showcasing different finishes and materials',
    prompt: `[Material transformation, cinematic VFX] The {productName} {productType} appears in studio lighting. [Morphing animation] Its surface changes between colors, finishes, or materials (metal, glass, leather) to showcase options. [Slow camera orbit] as the transformation happens smoothly. [Final hero shot] holds on the most striking variant, surrounded by soft, atmospheric lighting.`
  }
];

interface PromptSelectorProps {
  onSelectPrompt: (prompt: string) => void;
  productType: string;
  productName: string;
}

export function PromptSelector({ onSelectPrompt, productType, productName }: PromptSelectorProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<number | null>(null);

  const handleSelectPrompt = (id: number) => {
    setSelectedPrompt(id);
    const prompt = prompts[id].prompt
      .replace('{productType}', productType)
      .replace('{productName}', productName);
    onSelectPrompt(prompt);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Select Video Style</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prompts.map((prompt) => (
          <Card
            key={prompt.id}
            className={`p-4 cursor-pointer transition-all ${
              selectedPrompt === prompt.id
                ? 'border-primary ring-2 ring-primary'
                : 'hover:border-primary/50'
            }`}
            onClick={() => handleSelectPrompt(prompt.id)}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-medium">{prompt.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{prompt.description}</p>
              </div>
              {selectedPrompt === prompt.id && (
                <Check className="h-5 w-5 text-primary" />
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
} 