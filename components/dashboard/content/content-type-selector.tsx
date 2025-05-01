// components/dashboard/content/content-type-selector.tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { 
  FileText, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Mail, 
  ShoppingBag, 
  Megaphone
} from "lucide-react";

interface ContentTypeSelectorProps {
  onSelect: (type: string) => void;
}

// Content types with metadata
const contentTypes = [
  {
    id: "blog-post",
    title: "Blog Post",
    description: "Long-form content to educate and engage your audience",
    icon: <FileText className="h-6 w-6 text-purple-600" />,
    bgGradient: "from-purple-50 to-purple-100",
    borderColor: "border-purple-200",
    hoverBorderColor: "group-hover:border-purple-400"
  },
  {
    id: "instagram",
    title: "Instagram Post",
    description: "Engaging image and caption for Instagram",
    icon: <Instagram className="h-6 w-6 text-pink-600" />,
    bgGradient: "from-pink-50 to-pink-100",
    borderColor: "border-pink-200",
    hoverBorderColor: "group-hover:border-pink-400"
  },
  {
    id: "linkedin",
    title: "LinkedIn Post",
    description: "Professional content for your LinkedIn audience",
    icon: <Linkedin className="h-6 w-6 text-blue-600" />,
    bgGradient: "from-blue-50 to-blue-100",
    borderColor: "border-blue-200",
    hoverBorderColor: "group-hover:border-blue-400"
  },
  {
    id: "twitter",
    title: "Twitter Post",
    description: "Concise and engaging tweets for your audience",
    icon: <Twitter className="h-6 w-6 text-sky-600" />,
    bgGradient: "from-sky-50 to-sky-100",
    borderColor: "border-sky-200",
    hoverBorderColor: "group-hover:border-sky-400"
  },
  {
    id: "facebook",
    title: "Facebook Post",
    description: "Content to drive engagement on your Facebook page",
    icon: <Facebook className="h-6 w-6 text-indigo-600" />,
    bgGradient: "from-indigo-50 to-indigo-100",
    borderColor: "border-indigo-200",
    hoverBorderColor: "group-hover:border-indigo-400"
  },
  {
    id: "email",
    title: "Email Campaign",
    description: "Subject lines and body content for emails",
    icon: <Mail className="h-6 w-6 text-amber-600" />,
    bgGradient: "from-amber-50 to-amber-100",
    borderColor: "border-amber-200",
    hoverBorderColor: "group-hover:border-amber-400"
  },
  {
    id: "product-description",
    title: "Product Description",
    description: "Compelling descriptions for your products",
    icon: <ShoppingBag className="h-6 w-6 text-emerald-600" />,
    bgGradient: "from-emerald-50 to-emerald-100",
    borderColor: "border-emerald-200",
    hoverBorderColor: "group-hover:border-emerald-400"
  },
  {
    id: "ad-copy",
    title: "Ad Copy",
    description: "Persuasive copy for your digital advertising",
    icon: <Megaphone className="h-6 w-6 text-red-600" />,
    bgGradient: "from-red-50 to-red-100",
    borderColor: "border-red-200",
    hoverBorderColor: "group-hover:border-red-400"
  },
];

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
  },
  hover: { 
    scale: 1.03,
    transition: { type: "spring", stiffness: 300, damping: 10 }
  },
  tap: { 
    scale: 0.98,
    transition: { type: "spring", stiffness: 300, damping: 10 }
  }
};

export function ContentTypeSelector({ onSelect }: ContentTypeSelectorProps) {
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {contentTypes.map((type) => (
        <motion.div
          key={type.id}
          variants={itemVariants}
          whileHover="hover"
          whileTap="tap"
          className="cursor-pointer group"
          onClick={() => onSelect(type.id)}
        >
          <Card className={`border ${type.borderColor} ${type.hoverBorderColor} transition-all shadow-sm hover:shadow-md`}>
            <CardContent className="p-6">
              <div className={`rounded-full bg-gradient-to-br ${type.bgGradient} p-3 w-12 h-12 flex items-center justify-center mb-4`}>
                {type.icon}
              </div>
              <h3 className="text-lg font-semibold mb-1">{type.title}</h3>
              <p className="text-gray-600 text-sm">{type.description}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

