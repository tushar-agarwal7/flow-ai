"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Clock, CheckCircle2, XCircle } from "lucide-react";

interface EmailPreviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  email: {
    email: string;
    status: string;
    subject: string | null;
    sentAt: Date | null;
    emailContent: string | null;
  };
}

export function EmailPreviewDialog({ isOpen, onClose, email }: EmailPreviewDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] lg:max-w-[1200px] max-h-[90vh] overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold break-words">{email.subject}</DialogTitle>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all flex-1 min-w-[200px]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground break-all">To: {email.email}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all flex-1 min-w-[200px]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {email.sentAt ? formatDistanceToNow(new Date(email.sentAt), { addSuffix: true }) : "Not sent yet"}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all flex-1 min-w-[200px]">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    {email.status === "sent" ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    <Badge variant={
                      email.status === "sent" ? "success" :
                      email.status === "failed" ? "destructive" :
                      "secondary"
                    }>
                      {email.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </DialogHeader>

          <ScrollArea className="h-[60vh] w-full rounded-md border p-4">
            {email.emailContent ? (
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: email.emailContent }}
              />
            ) : (
              <p className="text-muted-foreground">No email content available</p>
            )}
          </ScrollArea>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
