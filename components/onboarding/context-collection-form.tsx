// components/onboarding/context-collection-form.tsx
"use client";

import { ChangeEvent, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FileText, X, Globe, Package, Zap, Upload, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContextCollectionData {
  documents: File[];
  socialAccounts: string[];
  productDescriptions: string;
  sellingPoints: string;
}

interface ContextCollectionFormProps {
  data: ContextCollectionData;
  updateData: (fields: Partial<ContextCollectionData>) => void;
}

export function ContextCollectionForm({ data, updateData }: ContextCollectionFormProps) {
  const [socialAccount, setSocialAccount] = useState("");

  const handleDocumentChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    
    const filesArray = Array.from(e.target.files);
    updateData({ documents: [...data.documents, ...filesArray] });
  };

  const removeDocument = (index: number) => {
    const newDocuments = [...data.documents];
    newDocuments.splice(index, 1);
    updateData({ documents: newDocuments });
  };

  const addSocialAccount = () => {
    if (!socialAccount.trim()) return;
    
    updateData({ socialAccounts: [...data.socialAccounts, socialAccount] });
    setSocialAccount("");
  };

  const removeSocialAccount = (index: number) => {
    const newAccounts = [...data.socialAccounts];
    newAccounts.splice(index, 1);
    updateData({ socialAccounts: newAccounts });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center">
          <Upload className="h-4 w-4 mr-2 text-gray-500" />
          Upload Company Documents
        </Label>
        <div className="flex flex-col gap-4">
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 bg-gray-50 hover:bg-gray-100 transition-colors">
            <label className="flex flex-col items-center justify-center cursor-pointer">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="text-center"
              >
                <div className="p-3 rounded-full bg-purple-100 mb-2 mx-auto">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  Click to upload documents
                </span>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOCX, TXT (max 10MB each)
                </p>
              </motion.div>
              <input 
                type="file" 
                multiple
                accept=".pdf,.docx,.doc,.txt" 
                className="hidden" 
                onChange={handleDocumentChange}
              />
            </label>
          </div>
          
          <AnimatePresence>
            {data.documents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <h3 className="font-medium text-sm mb-3">Uploaded Documents</h3>
                  <ul className="space-y-2">
                    {data.documents.map((doc, index) => (
                      <motion.li 
                        key={index} 
                        className="flex justify-between items-center p-2 bg-white rounded-lg border border-gray-100"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center">
                          <div className="p-2 bg-blue-50 rounded-md mr-3">
                            <FileText className="h-4 w-4 text-blue-500" />
                          </div>
                          <div>
                            <span className="text-sm font-medium truncate block max-w-[180px]">{doc.name}</span>
                            <span className="text-xs text-gray-500">{(doc.size / 1024).toFixed(0)} KB</span>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => removeDocument(index)}
                          className="h-8 w-8 p-0 rounded-full text-gray-500 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="text-xs text-gray-500">
          AI will analyze these documents to better understand your company
        </p>
      </div>
      
      <div className="space-y-3">
        <Label className="text-sm font-medium flex items-center">
          <Globe className="h-4 w-4 mr-2 text-gray-500" />
          Social Media Accounts
        </Label>
        <div className="flex gap-2">
          <Input 
            placeholder="https://linkedin.com/company/yourcompany" 
            value={socialAccount}
            onChange={(e) => setSocialAccount(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addSocialAccount()}
            className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
          <Button 
            type="button" 
            variant="secondary"
            onClick={addSocialAccount}
          >
            Add
          </Button>
        </div>
        
        <AnimatePresence>
          {data.socialAccounts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <ul className="space-y-2">
                {data.socialAccounts.map((account, index) => (
                  <motion.li 
                    key={index} 
                    className="flex justify-between items-center p-2 bg-white rounded-lg border border-gray-200"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-sm truncate max-w-[300px]">{account}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => removeSocialAccount(index)}
                      className="h-8 w-8 p-0 rounded-full text-gray-500 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        
        <p className="text-xs text-gray-500">
          AI will analyze your social presence for better content recommendations
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="product-descriptions" className="text-sm font-medium flex items-center">
          <Package className="h-4 w-4 mr-2 text-gray-500" />
          Product Descriptions
        </Label>
        <Textarea 
          id="product-descriptions" 
          placeholder="Describe your products or services in detail" 
          rows={3}
          value={data.productDescriptions}
          onChange={(e) => updateData({ productDescriptions: e.target.value })}
          className="resize-none transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        <p className="text-xs text-gray-500">
          This information will be used to generate product-specific marketing content
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="selling-points" className="text-sm font-medium flex items-center">
          <Zap className="h-4 w-4 mr-2 text-gray-500" />
          Key Selling Points
        </Label>
        <Textarea 
          id="selling-points" 
          placeholder="What makes your offering unique? List your key advantages and selling points" 
          rows={3}
          value={data.sellingPoints}
          onChange={(e) => updateData({ sellingPoints: e.target.value })}
          className="resize-none transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
        <p className="text-xs text-gray-500">
          These will be emphasized in your AI-generated marketing materials
        </p>
      </div>
    </div>
  );
}