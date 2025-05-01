"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { Mail, AlertCircle, CheckCircle2, Clock, FileText } from "lucide-react";
import { Badge } from "./ui/badge";
import { format } from "date-fns";

interface CampaignDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: {
    id: string;
    name: string;
    status: string;
    totalEmails: number;
    successful: number;
    failed: number;
    createdAt: Date;
    context: string;
    tone: string;
    emailType: string;
    leads: Array<{
      id: string;
      email: string;
      status: string;
      sentAt: Date | null;
      emailContent: string | null;
      subject: string | null;
      data: Record<string, any>;
    }>;
  };
}

export function CampaignDetailsDialog({
  isOpen,
  onClose,
  campaign,
}: CampaignDetailsDialogProps) {
  const failedLeads = campaign.leads.filter(lead => lead.status === "FAILED");
  const sentLeads = campaign.leads.filter(lead => lead.status === "SENT");

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{campaign.name}</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Created on {format(new Date(campaign.createdAt), "PPP")}
          </p>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="failed" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Failed ({failedLeads.length})
            </TabsTrigger>
            <TabsTrigger value="sent" className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Sent ({sentLeads.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Campaign Status</h3>
                  <Badge variant={campaign.status === "COMPLETED" ? "success" : "secondary"}>
                    {campaign.status}
                  </Badge>
                </div>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Email Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline">{campaign.emailType}</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tone</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline">{campaign.tone}</Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Campaign Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{campaign.context}</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="failed" className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Failed Emails</h3>
                <Badge variant="destructive">{failedLeads.length}</Badge>
              </div>
              <div className="mt-4 space-y-4">
                {failedLeads.map((lead) => (
                  <Card key={lead.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{lead.email}</p>
                        <p className="text-sm text-muted-foreground">{lead.data.error || "Unknown error"}</p>
                      </div>
                      <Badge variant="destructive">Failed</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="sent" className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Sent Emails</h3>
                <Badge variant="success">{sentLeads.length}</Badge>
              </div>
              <div className="mt-4 space-y-4">
                {sentLeads.map((lead) => (
                  <Card key={lead.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{lead.email}</p>
                        <p className="text-sm text-muted-foreground">
                          {lead.sentAt ? new Date(lead.sentAt).toLocaleString() : "Not sent yet"}
                        </p>
                      </div>
                      <Badge variant="success">Sent</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
