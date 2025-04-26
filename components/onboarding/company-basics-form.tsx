// components/onboarding/company-basics-form.tsx
"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, Building2, TrendingUp, Briefcase } from "lucide-react";

interface CompanyBasicsData {
  name: string;
  website: string;
  industry: string;
  size: string;
  fundingStage: string;
}

interface CompanyBasicsFormProps {
  data: CompanyBasicsData;
  updateData: (fields: Partial<CompanyBasicsData>) => void;
}

export function CompanyBasicsForm({ data, updateData }: CompanyBasicsFormProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="company-name" className="text-sm font-medium flex items-center">
          <Building2 className="h-4 w-4 mr-2 text-gray-500" />
          Company Name*
        </Label>
        <Input 
          id="company-name" 
          placeholder="Acme Inc." 
          value={data.name}
          onChange={(e) => updateData({ name: e.target.value })}
          className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          required
        />
        <p className="text-xs text-gray-500">This will be used throughout your AI-generated content</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="website" className="text-sm font-medium flex items-center">
          <Globe className="h-4 w-4 mr-2 text-gray-500" />
          Website URL
        </Label>
        <Input 
          id="website" 
          placeholder="https://yourcompany.com" 
          value={data.website}
          onChange={(e) => updateData({ website: e.target.value })}
          className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="industry" className="text-sm font-medium flex items-center">
          <Briefcase className="h-4 w-4 mr-2 text-gray-500" />
          Industry*
        </Label>
        <Select 
          value={data.industry} 
          onValueChange={(value) => updateData({ industry: value })}
          required
        >
          <SelectTrigger id="industry" className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
            <SelectValue placeholder="Select industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="saas">SaaS</SelectItem>
            <SelectItem value="ecommerce">E-commerce</SelectItem>
            <SelectItem value="fintech">Fintech</SelectItem>
            <SelectItem value="healthcare">Healthcare</SelectItem>
            <SelectItem value="education">Education</SelectItem>
            <SelectItem value="retail">Retail</SelectItem>
            <SelectItem value="food">Food & Beverage</SelectItem>
            <SelectItem value="travel">Travel & Hospitality</SelectItem>
            <SelectItem value="real-estate">Real Estate</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-gray-500">This helps our AI generate industry-specific content</p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="company-size" className="text-sm font-medium flex items-center">
          <Building2 className="h-4 w-4 mr-2 text-gray-500" />
          Company Size
        </Label>
        <Select 
          value={data.size} 
          onValueChange={(value) => updateData({ size: value })}
        >
          <SelectTrigger id="company-size" className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
            <SelectValue placeholder="Select size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-10">1-10 employees</SelectItem>
            <SelectItem value="11-50">11-50 employees</SelectItem>
            <SelectItem value="51-200">51-200 employees</SelectItem>
            <SelectItem value="201-500">201-500 employees</SelectItem>
            <SelectItem value="500+">500+ employees</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="funding-stage" className="text-sm font-medium flex items-center">
          <TrendingUp className="h-4 w-4 mr-2 text-gray-500" />
          Funding Stage
        </Label>
        <Select 
          value={data.fundingStage} 
          onValueChange={(value) => updateData({ fundingStage: value })}
        >
          <SelectTrigger id="funding-stage" className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
            <SelectValue placeholder="Select funding stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pre-seed">Pre-seed</SelectItem>
            <SelectItem value="seed">Seed</SelectItem>
            <SelectItem value="series-a">Series A</SelectItem>
            <SelectItem value="series-b">Series B</SelectItem>
            <SelectItem value="series-c+">Series C+</SelectItem>
            <SelectItem value="bootstrapped">Bootstrapped</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}