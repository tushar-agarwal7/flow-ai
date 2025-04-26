// app/(dashboard)/dashboard/chat/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessagesSquare } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="flex flex-col space-y-6 h-[calc(100vh-120px)]">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Marketing Chat</h1>
        <p className="text-muted-foreground">
          Get marketing advice and content suggestions from our AI assistant
        </p>
      </div>

      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>Marketing Assistant</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="flex justify-center items-center h-full">
              <div className="text-center">
                <MessagesSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Your Marketing Assistant</h3>
                <p className="text-muted-foreground mb-4 max-w-md">
                  Ask me anything about marketing for your company. I can help with content ideas,
                  campaign suggestions, copywriting, and more.
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Try asking:</p>
                  <div className="grid gap-2">
                    <Button variant="outline" size="sm">
                      Generate a social media campaign for product launch
                    </Button>
                    <Button variant="outline" size="sm">
                      Write a blog post outline about industry trends
                    </Button>
                    <Button variant="outline" size="sm">
                      Suggest email subject lines that increase open rates
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input 
                placeholder="Type your marketing question here..." 
                className="flex-1"
              />
              <Button>Send</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}