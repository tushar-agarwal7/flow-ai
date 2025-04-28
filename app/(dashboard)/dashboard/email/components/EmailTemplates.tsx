"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

export interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
}

export const templates: Template[] = [
  {
    id: "minimal",
    name: "Minimal Business Email",
    description: "Clean and professional template for business communications",
    preview: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Minimal Business Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <tr>
            <td style="padding: 20px; background-color: #2c3e50; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">[Company Name]</h1>
            </td>
        </tr>
        <tr>
            <td style="padding: 40px 30px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
                <p style="margin-top: 0; color: #333333; font-size: 16px;">Dear [Recipient Name],</p>
                <p style="color: #333333; font-size: 16px; line-height: 1.5;">[Email Content]</p>
                <div style="margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-left: 4px solid #2c3e50;">
                    <h3 style="margin-top: 0; color: #2c3e50; font-size: 18px;">Key Benefits:</h3>
                    <ul style="color: #333333; font-size: 16px; line-height: 1.5; padding-left: 20px;">
                        <li>[Benefit 1]</li>
                        <li>[Benefit 2]</li>
                        <li>[Benefit 3]</li>
                    </ul>
                </div>
                <p style="color: #333333; font-size: 16px; line-height: 1.5; margin-bottom: 0;">Best regards,</p>
                <p style="color: #333333; font-size: 16px; line-height: 1.5; margin-top: 5px;">
                    [Your Name]<br>
                    [Your Position]
                </p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; background-color: #f1f1f1; text-align: center; border-top: 3px solid #2c3e50;">
                <p style="margin: 0; color: #666666; font-size: 14px;">© 2025 [Company Name]. All rights reserved.</p>
            </td>
        </tr>
    </table>
</body>
</html>`
  },
  {
    id: "colorful",
    name: "Colorful Announcement Email",
    description: "Vibrant template for announcements and promotions",
    preview: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Colorful Announcement Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f0f0f0;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <tr>
            <td>
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                        <td style="background-color: #8e44ad; padding: 20px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 28px; text-transform: uppercase; letter-spacing: 2px;">[Announcement Title]</h1>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td style="padding: 30px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
                <p style="color: #333333; font-size: 16px; line-height: 1.5;">Hello [Recipient Name],</p>
                <p style="color: #333333; font-size: 16px; line-height: 1.5;">[Email Content]</p>
                <div style="margin: 25px 0; padding: 25px; background-color: #f3e5f5; border-radius: 10px; text-align: center;">
                    <h2 style="color: #8e44ad; margin: 0 0 15px 0; font-size: 24px;">[Feature Title]</h2>
                    <p style="color: #333333; font-size: 16px; line-height: 1.5; margin: 0 0 20px 0;">[Feature Description]</p>
                </div>
                <p style="color: #333333; font-size: 16px; line-height: 1.5; margin-bottom: 0;">Warm regards,</p>
                <p style="color: #333333; font-size: 16px; line-height: 1.5; margin-top: 5px;">The [Company Name] Team</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; background-color: #8e44ad; text-align: center;">
                <p style="margin: 0; color: #ffffff; font-size: 12px;">© 2025 [Company Name]. All rights reserved.</p>
            </td>
        </tr>
    </table>
</body>
</html>`
  },
  {
    id: "newsletter",
    name: "Modern Newsletter Email",
    description: "Contemporary template for newsletters and updates",
    preview: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Modern Newsletter Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f7f7;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <tr>
            <td style="padding: 0;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                        <td style="background-color: #3498db; padding: 15px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 300; letter-spacing: 1px;">[Newsletter Title]</h1>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td style="padding: 30px 20px; border-left: 1px solid #e0e0e0; border-right: 1px solid #e0e0e0;">
                <p style="color: #555555; font-size: 16px; line-height: 1.5;">Hello [Recipient Name],</p>
                <p style="color: #555555; font-size: 16px; line-height: 1.5;">[Email Content]</p>
                <div style="margin: 30px 0; padding-bottom: 20px; border-bottom: 1px solid #e0e0e0;">
                    <h2 style="color: #3498db; margin: 0 0 15px 0; font-size: 22px; font-weight: 600;">[Article Title]</h2>
                    <p style="color: #555555; font-size: 16px; line-height: 1.5;">[Article Content]</p>
                </div>
                <p style="color: #555555; font-size: 16px; line-height: 1.5; margin-bottom: 0;">Best regards,</p>
                <p style="color: #555555; font-size: 16px; line-height: 1.5; margin-top: 5px;">The [Company Name] Team</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; background-color: #ecf0f1; text-align: center; border-top: 3px solid #3498db;">
                <p style="margin: 0; color: #555555; font-size: 12px;">© 2025 [Company Name]. All rights reserved.</p>
            </td>
        </tr>
    </table>
</body>
</html>`
  }
];

interface EmailTemplatesProps {
  onTemplateSelect: (template: string) => void;
}

export function EmailTemplates({ onTemplateSelect }: EmailTemplatesProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Load selected template from localStorage on component mount
  useEffect(() => {
    const savedTemplate = localStorage.getItem('selectedEmailTemplate');
    if (savedTemplate) {
      setSelectedTemplate(savedTemplate);
      const template = templates.find(t => t.id === savedTemplate);
      if (template) {
        onTemplateSelect(template.preview);
      }
    }
  }, [onTemplateSelect]);

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      onTemplateSelect(template.preview);
      // Save selected template to localStorage
      localStorage.setItem('selectedEmailTemplate', templateId);
      toast.success(`Selected ${template.name} template`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              className={`cursor-pointer transition-all ${
                selectedTemplate === template.id
                  ? 'border-primary shadow-lg'
                  : 'border-gray-100 hover:border-purple-200 hover:shadow-md'
              }`}
              onClick={() => handleTemplateSelect(template.id)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </CardHeader>
              <CardContent>
                <div
                  className="h-40 overflow-hidden rounded-lg border border-gray-200"
                  dangerouslySetInnerHTML={{ __html: template.preview }}
                />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {selectedTemplate && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-gray-100">
            <CardHeader>
              <CardTitle>Template Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className="h-[500px] overflow-auto rounded-lg border border-gray-200"
                dangerouslySetInnerHTML={{
                  __html: templates.find(t => t.id === selectedTemplate)?.preview || ''
                }}
              />
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
