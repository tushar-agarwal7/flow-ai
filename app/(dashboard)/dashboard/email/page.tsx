"use client";
import { useRef, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Mail, BarChart, Users, Settings } from "lucide-react";
import { processCSV } from "@/actions/mailMarketing/ProcessCsv";
import { EmailConfigDialog } from "./components/EmailConfigDialog";
import { CampaignDetailsDialog } from "./components/CampaignDetailsDialog";
import { getActiveCampaigns, getTotalEmailsSent, getRecentCampaigns } from "@/actions/mailMarketing/GetCampaignStats";
import { getCampaignAnalytics } from "@/actions/mailMarketing/GetCampaignAnalytics";
import { generateAndSendEmails } from "@/actions/mailMarketing/GenerateEmails";
import { EmailTemplates } from "./components/EmailTemplates";
import { toast } from "react-hot-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmailPreviewDialog } from "./components/EmailPreviewDialog";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface Lead {
  id: string;
  email: string;
  status: string;
  sentAt: Date | null;
  emailContent: string | null;
  subject: string | null;
  data: Record<string, any>;
}

interface Campaign {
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
  leads: Lead[];
}

interface Analytics {
  totalCampaigns: number;
  totalEmailsSent: number;
  totalEmailsFailed: number;
  averageOpenRate: number;
  campaigns: Campaign[];
}

export default function EmailMarketingPage() {
  const [activeTab, setActiveTab] = useState("campaigns");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<{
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
    leads: {
      id: string;
      email: string;
      name: string | null;
      status: string;
      sentAt: Date | null;
      data: Record<string, any>;
    }[];
  } | null>(null);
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
  const [analytics, setAnalytics] = useState<Analytics>({
    totalCampaigns: 0,
    totalEmailsSent: 0,
    totalEmailsFailed: 0,
    averageOpenRate: 0,
    campaigns: []
  });
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false);
  const [pollingInterval, setPollingInterval] = useState<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [selectedEmail, setSelectedEmail] = useState<{
    email: string;
    status: string;
    subject: string | null;
    sentAt: Date | null;
    emailContent: string | null;
  } | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [activeCampaigns, totalEmailsSent, recentCampaigns] = await Promise.all([
          getActiveCampaigns(),
          getTotalEmailsSent(),
          getRecentCampaigns()
        ]);
        // console.log(totalEmailsSent)
        setStats({
          activeCampaigns,
          totalEmailsSent,
          recentCampaigns: recentCampaigns as []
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

  const handleTabChange = async (value: string) => {
    setActiveTab(value);
    if (value === "analytics") {
      setIsLoadingAnalytics(true);
      try {
        const analyticsData = await getCampaignAnalytics();
        setAnalytics(analyticsData);
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      } finally {
        setIsLoadingAnalytics(false);
      }
    }
  };

  const startPolling = () => {
    // Clear any existing interval
    if (pollingInterval) {
      clearInterval(pollingInterval);
    }

    // Start new polling interval
    const interval = setInterval(async () => {
      try {
        const [activeCampaigns, totalEmailsSent, recentCampaigns] = await Promise.all([
          getActiveCampaigns(),
          getTotalEmailsSent(),
          getRecentCampaigns()
        ]);

        setStats({
          activeCampaigns,
          totalEmailsSent,
          recentCampaigns: recentCampaigns as []
        });

        // If no active campaigns, stop polling
        if (activeCampaigns === 0) {
          clearInterval(interval);
          setPollingInterval(null);
        }
      } catch (error) {
        console.error("Failed to fetch campaign updates:", error);
      }
    }, 5000); // Poll every 5 seconds

    setPollingInterval(interval);
  };

  const handleCampaignStart = async (config: {
    tone: string;
    emailType: string;
    context: string;
    template: string;
  }) => {
    if (!csvData) return;

    try {
      await generateAndSendEmails({
        csvData,
        tone: config.tone,
        emailType: config.emailType,
        context: config.context,
        template: config.template
      });

      // Update stats immediately
      const [activeCampaigns, totalEmailsSent, recentCampaigns] = await Promise.all([
        getActiveCampaigns(),
        getTotalEmailsSent(),
        getRecentCampaigns()
      ]);

      setStats({
        activeCampaigns,
        totalEmailsSent,
        recentCampaigns: recentCampaigns as []
      });

      // If there are active campaigns, start polling
      if (activeCampaigns > 0) {
        startPolling();
      }
    } catch (error) {
      console.error("Failed to start campaign:", error);
    }
  };

  // Cleanup polling interval on component unmount
  useEffect(() => {
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Email Marketing</h1>
        <Button className="bg-primary">
          <Mail className="mr-2 h-4 w-4" />
          New Campaign
        </Button>
      </div>

      <Tabs defaultValue="campaigns" className="space-y-4" onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="campaigns">
            <Mail className="mr-2 h-4 w-4" />
            Campaigns Activity
          </TabsTrigger>
          <TabsTrigger value="contacts">
            <Users className="mr-2 h-4 w-4" />
            Create Campaigns
          </TabsTrigger>
          <TabsTrigger value="analytics">
            <BarChart className="mr-2 h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="mr-2 h-4 w-4" />
            Templates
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
                          } `}>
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
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.totalCampaigns}</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Total Emails Sent</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.totalEmailsSent}</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Failed Emails</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.totalEmailsFailed}</div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Average Open Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.averageOpenRate.toFixed(2)}%</div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Card className="border-gray-100">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle>Email History</CardTitle>
                      <CardDescription>
                        Detailed view of all sent emails
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Email</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Subject</TableHead>
                          <TableHead>Sent</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {analytics.campaigns.flatMap(campaign =>
                          campaign.leads.map(lead => (
                            <TableRow
                              key={lead.id}
                              className="cursor-pointer hover:bg-muted/50"
                              onClick={() => setSelectedEmail({
                                email: lead.email,
                                status: lead.status,
                                subject: lead.subject,
                                sentAt: lead.sentAt,
                                emailContent: lead.emailContent
                              })}
                            >
                              <TableCell>{lead.email}</TableCell>
                              <TableCell>
                                <Badge variant={
                                  lead.status === "sent" ? "success" :
                                  lead.status === "failed" ? "destructive" :
                                  "secondary"
                                }>
                                  {lead.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{lead.subject || "No subject"}</TableCell>
                              <TableCell>
                                {lead.sentAt ? formatDistanceToNow(new Date(lead.sentAt), { addSuffix: true }) : "Not sent yet"}
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {selectedEmail && (
            <EmailPreviewDialog
              isOpen={!!selectedEmail}
              onClose={() => setSelectedEmail(null)}
              email={selectedEmail}
            />
          )}
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Email Settings</CardTitle>
              <CardDescription>
                Configure your email templates and settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Email Templates</h3>
                  <EmailTemplates
                    onTemplateSelect={(template) => {
                      setSelectedTemplate(template);
                      toast.success("Template selected successfully");
                    }}
                  />
                </div>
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
          onCampaignStart={handleCampaignStart}
        />
      )}

      {selectedCampaign && (
        <CampaignDetailsDialog
          isOpen={!!selectedCampaign}
          onClose={() => setSelectedCampaign(null)}
          campaign={selectedCampaign}
        />
      )}
    </div>
  );
}
