"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { generateAndSendEmails } from "@/actions/GenerateEmails";

interface EmailConfigDialogProps {
  isOpen: boolean;
  onClose: () => void;
  csvData: {
    headers: string[];
    data: Record<string, string>[];
    totalRows: number;
  };
}

export function EmailConfigDialog({ isOpen, onClose, csvData }: EmailConfigDialogProps) {
  const [tone, setTone] = useState("friendly");
  const [emailType, setEmailType] = useState("generic");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await generateAndSendEmails({
        csvData,
        tone,
        emailType,
        context
      });
      onClose();
    } catch (error) {
      console.error("Failed to send emails:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Email Configuration</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>Email Tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="persuasive">Persuasive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Email Type</Label>
            <RadioGroup value={emailType} onValueChange={setEmailType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="generic" id="generic" />
                <Label htmlFor="generic">Generic (Same email for everyone)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="personalized" id="personalized" />
                <Label htmlFor="personalized">Personalized (Custom for each person)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label>Email Context</Label>
            <Textarea
              placeholder="Enter the context for your email campaign..."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label>CSV Preview</Label>
            <div className="max-h-[200px] overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {csvData.headers.map((header) => (
                      <th key={header} className="border px-4 py-2">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {csvData.data.slice(0, 5).map((row, index) => (
                    <tr key={index}>
                      {csvData.headers.map((header) => (
                        <td key={header} className="border px-4 py-2">{row[header]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {csvData.totalRows > 5 && (
                <p className="text-sm text-muted-foreground mt-2">
                  Showing 5 of {csvData.totalRows} rows
                </p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Sending..." : "Start Campaign"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
