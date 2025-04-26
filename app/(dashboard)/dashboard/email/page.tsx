"use client";
import { useRef, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Mail, BarChart, Users, Settings } from "lucide-react";
import { processCSV } from "@/actions/ProcessCsv";
import { EmailConfigDialog } from "./components/EmailConfigDialog";
import { getActiveCampaigns, getTotalEmailsSent, getRecentCampaigns } from "@/actions/GetCampaignStats";

export default function EmailMarketingPage() {
  const [activeTab, setActiveTab] = useState("campaigns");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [csvData, setCsvData] = useState<{
    headers: string[];
    data: Record<string, string>[];
    totalRows: number;
  } | null>(null);
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalEmailsSent: 0,
    recentCampaigns: []
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [activeCampaigns, totalEmailsSent, recentCampaigns] = await Promise.all([
          getActiveCampaigns(),
          getTotalEmailsSent(),
          getRecentCampaigns()
        ]);

        setStats({
          activeCampaigns,
          totalEmailsSent,
          recentCampaigns
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  const handleFileUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    try {
      const result = await processCSV(formData);
      setCsvData(result);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Failed to process CSV:", error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Email Marketing</h1>
        <Button className="bg-primary">
          <Mail className="mr-2 h-4 w-4" />
          New Campaign
        </Button>
      </div>

      <Tabs defaultValue="campaigns" className="space-y-4">
        <TabsList>
          <TabsTrigger value="campaigns">
            <Mail className="mr-2 h-4 w-4" />
            Campaigns
          </TabsTrigger>
          <TabsTrigger value="contacts">
            <Users className="mr-2 h-4 w-4" />
            Contacts
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart className="mr-2 h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Active Campaigns</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stats.activeCampaigns}</p>
                <p className="text-sm text-muted-foreground">Running campaigns</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Total Emails Sent</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stats.totalEmailsSent}</p>
                <p className="text-sm text-muted-foreground">This month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Open Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">24.5%</p>
                <p className="text-sm text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentCampaigns.length > 0 ? (
                  <div className="space-y-4">
                    {stats.recentCampaigns.map((campaign: any) => (
                      <div key={campaign.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{campaign.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(campaign.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            campaign.status === 'completed' ? 'bg-green-100 text-green-800' :
                            campaign.status === 'sending' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {campaign.status}
                          </span>
                        </div>
                        <div className="mt-2">
                          <p className="text-sm">
                            {campaign.leads.filter((lead: any) => lead.status === 'sent').length} emails sent
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No campaigns yet. Create your first campaign!</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Import Contacts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="csv">Upload CSV File</Label>
                  <div className="flex items-center space-x-2">
                    <Input id="csv" type="file" accept=".csv" ref={fileInputRef} />
                    <Button onClick={handleFileUpload}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">No analytics data available yet.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Email Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-muted-foreground">Configure your email settings here.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {csvData && (
        <EmailConfigDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          csvData={csvData}
        />
      )}
    </div>
  );
}
