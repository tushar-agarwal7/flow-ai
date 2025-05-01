// components/dashboard/content/content-history.tsx
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { 
  FileText, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Mail, 
  ShoppingBag, 
  Megaphone,
  Search,
  Filter,
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
  Copy,
  RefreshCw
} from "lucide-react";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/ui/empty-state";

interface ContentHistoryProps {
  onEditContent: (content: any) => void;
}

type ContentItem = {
  id: string;
  type: string;
  title: string;
  content: string;
  imageUrl?: string;
  createdAt: string;
  status: string;
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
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

export function ContentHistory({ onEditContent }: ContentHistoryProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    fetchContentItems();
  }, []);

  const fetchContentItems = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/dashboard/content-items");
      if (!response.ok) {
        throw new Error("Failed to fetch content items");
      }
      const data = await response.json();
      setContentItems(data.contentItems || []);
    } catch (error) {
      console.error("Error fetching content items:", error);
      toast.error("Failed to load content history");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/dashboard/content-items/${id}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        throw new Error("Failed to delete item");
      }
      
      // Remove the deleted item from state
      setContentItems(contentItems.filter(item => item.id !== id));
      toast.success("Content deleted successfully!");
    } catch (error) {
      console.error("Error deleting content:", error);
      toast.error("Failed to delete content");
    }
  };

  const handleCopy = (item: ContentItem) => {
    const textToCopy = item.title ? `${item.title}\n\n${item.content}` : item.content;
    navigator.clipboard.writeText(textToCopy);
    toast.success("Content copied to clipboard!");
  };

  const getFilteredContent = () => {
    return contentItems
      .filter(item => {
        // Apply search filter
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              item.content.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Apply type filter
        const matchesType = typeFilter === "all" || item.type === typeFilter;
        
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        // Apply sorting
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        
        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
  };

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case "blog-post":
        return <FileText className="h-4 w-4 text-purple-600" />;
      case "instagram":
        return <Instagram className="h-4 w-4 text-pink-600" />;
      case "linkedin":
        return <Linkedin className="h-4 w-4 text-blue-600" />;
      case "twitter":
        return <Twitter className="h-4 w-4 text-sky-600" />;
      case "facebook":
        return <Facebook className="h-4 w-4 text-indigo-600" />;
      case "email":
        return <Mail className="h-4 w-4 text-amber-600" />;
      case "product-description":
        return <ShoppingBag className="h-4 w-4 text-emerald-600" />;
      case "ad-copy":
        return <Megaphone className="h-4 w-4 text-red-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case "blog-post":
        return "Blog Post";
      case "instagram":
        return "Instagram";
      case "linkedin":
        return "LinkedIn";
      case "twitter":
        return "Twitter";
      case "facebook":
        return "Facebook";
      case "email":
        return "Email";
      case "product-description":
        return "Product";
      case "ad-copy":
        return "Ad Copy";
      default:
        return type;
    }
  };

  const filteredContent = getFilteredContent();

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="w-64 h-8 bg-gray-200 animate-pulse rounded"></div>
          <div className="flex gap-2">
            <div className="w-32 h-10 bg-gray-200 animate-pulse rounded"></div>
            <div className="w-32 h-10 bg-gray-200 animate-pulse rounded"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, index) => (
            <Card key={index} className="border border-gray-100">
              <CardContent className="p-0">
                <div className="h-48 bg-gray-200 animate-pulse"></div>
                <div className="p-4 space-y-2">
                  <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search content..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Select 
            value={typeFilter} 
            onValueChange={setTypeFilter}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="blog-post">Blog Posts</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="linkedin">LinkedIn</SelectItem>
              <SelectItem value="twitter">Twitter</SelectItem>
              <SelectItem value="facebook">Facebook</SelectItem>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="product-description">Product Desc</SelectItem>
              <SelectItem value="ad-copy">Ad Copy</SelectItem>
            </SelectContent>
          </Select>
          
          <Select 
            value={sortOrder} 
            onValueChange={setSortOrder}
          >
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="icon"
            onClick={fetchContentItems}
            className="h-10 w-10"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {filteredContent.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-10 w-10 text-muted-foreground" />}
          title="No content found"
          description={
            searchQuery || typeFilter !== "all"
              ? "Try adjusting your search or filters"
              : "Generate your first content to see it here"
          }
        />
      ) : (
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredContent.map((item) => (
            <motion.div 
              key={item.id}
              variants={itemVariants}
            >
              <Card className="border border-gray-100 hover:shadow-md transition-shadow overflow-hidden group">
                <CardContent className="p-0 relative">
                  {item.imageUrl ? (
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                        AI Generated
                      </div>
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <div className="text-gray-400">
                        <FileText className="h-12 w-12 mx-auto mb-2" />
                        <span className="text-sm">Text Content</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-medium flex items-center gap-1 border border-gray-200">
                    {getContentTypeIcon(item.type)}
                    <span>{getContentTypeLabel(item.type)}</span>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-lg line-clamp-1 mb-1">{item.title}</h3>
                    <div className="flex items-center text-gray-500 text-xs mb-2">
                      <CalendarDays className="h-3 w-3 mr-1" />
                      <span>{format(new Date(item.createdAt), "MMM d, yyyy")}</span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-3">{item.content}</p>
                    
                    <div className="flex justify-between items-center">
                      <Button
                        variant="outline" 
                        size="sm"
                        className="text-xs"
                        onClick={() => onEditContent(item)}
                      >
                        View
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            •••
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEditContent(item)} className="cursor-pointer">
                            <Pencil className="h-4 w-4 mr-2" />
                            <span>Edit</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleCopy(item)} className="cursor-pointer">
                            <Copy className="h-4 w-4 mr-2" />
                            <span>Copy</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleDelete(item.id)} 
                            className="text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            <span>Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}