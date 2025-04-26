// app/(dashboard)/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart, 
  MessageSquare, 
  Image as ImageIcon, 
  FileText, 
  ArrowUpRight,
  Plus,
  Zap,
  TrendingUp,
  BarChart2,
  ChevronDown,
  Filter,
  RefreshCw,
  Phone
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import axios from "axios";

interface DashboardStat {
  title: string;
  value: string;
  trend: number;
  icon?: React.ReactNode;
  iconBg?: string;
}

interface ChartDataPoint {
  name: string;
  views: number;
  engagement: number;
  conversion: number;
}

interface ContentDistribution {
  name: string;
  value: number;
  color: string;
}

interface TopContentItem {
  id: string;
  title: string;
  date: string;
  comments: number;
  engagement: number;
  icon: string;
  iconBg: string;
  type: string;
  author: string;
}

interface Recommendation {
  title: string;
  description: string;
  bgColor: string;
  borderColor: string;
}

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoadingStats, setIsLoadingStats] = useState(false);
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [isLoadingDistribution, setIsLoadingDistribution] = useState(false);
  const [isLoadingTopContent, setIsLoadingTopContent] = useState(false);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);
  
  const [timeRange, setTimeRange] = useState("weekly");
  const [contentType, setContentType] = useState("all");
  const [selectedMetric, setSelectedMetric] = useState("views");
  
  const [stats, setStats] = useState<DashboardStat[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [contentDistribution, setContentDistribution] = useState<ContentDistribution[]>([]);
  const [topContent, setTopContent] = useState<TopContentItem[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  // Icons mapped to stats
  const statsIcons = {
    "Content Created": <FileText className="h-4 w-4 text-white" />,
    "AI Conversations": <MessageSquare className="h-4 w-4 text-white" />,
    "Images Generated": <ImageIcon className="h-4 w-4 text-white" />,
    "Marketing Score": <BarChart className="h-4 w-4 text-white" />
  };

  const statsIconBgs = {
    "Content Created": "bg-purple-600",
    "AI Conversations": "bg-blue-500",
    "Images Generated": "bg-pink-500",
    "Marketing Score": "bg-green-500"
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoaded(true);
      await Promise.all([
        fetchStats(),
        fetchChartData(),
        fetchContentDistribution(),
        fetchTopContent(),
        fetchRecommendations()
      ]);
    };
    
    fetchAllData();
  }, []);
  
  useEffect(() => {
    fetchStats();
  }, [timeRange]);
  
  useEffect(() => {
    fetchChartData();
  }, [timeRange, selectedMetric]);
  
  useEffect(() => {
    fetchContentDistribution();
  }, [contentType]);
  
  const fetchStats = async () => {
    setIsLoadingStats(true);
    try {
      const response = await axios.get(`/api/dashboard/stats?timeRange=${timeRange}`);
      
      // Add icons to stats
      const statsWithIcons = response.data.stats.map((stat: DashboardStat) => ({
        ...stat,
        icon: statsIcons[stat.title as keyof typeof statsIcons],
        iconBg: statsIconBgs[stat.title as keyof typeof statsIconBgs]
      }));
      
      setStats(statsWithIcons);
    } catch (error) {
      console.error("Error fetching stats:", error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setIsLoadingStats(false);
    }
  };
  
  const fetchChartData = async () => {
    setIsLoadingChart(true);
    try {
      const response = await axios.get(`/api/dashboard/chart?timeRange=${timeRange}&metric=${selectedMetric}`);
      setChartData(response.data.chartData);
    } catch (error) {
      console.error("Error fetching chart data:", error);
      toast.error("Failed to load chart data");
    } finally {
      setIsLoadingChart(false);
    }
  };
  
  const fetchContentDistribution = async () => {
    setIsLoadingDistribution(true);
    try {
      const response = await axios.get(`/api/dashboard/content-distribution?contentType=${contentType}`);
      setContentDistribution(response.data.distributionData);
    } catch (error) {
      console.error("Error fetching content distribution:", error);
      toast.error("Failed to load content distribution data");
    } finally {
      setIsLoadingDistribution(false);
    }
  };
  // app/(dashboard)/dashboard/page.tsx (continued)
  const fetchTopContent = async () => {
    setIsLoadingTopContent(true);
    try {
      const response = await axios.get('/api/dashboard/top-content');
      setTopContent(response.data.topContent);
    } catch (error) {
      console.error("Error fetching top content:", error);
      toast.error("Failed to load top performing content");
    } finally {
      setIsLoadingTopContent(false);
    }
  };
  
  const fetchRecommendations = async () => {
    setIsLoadingRecommendations(true);
    try {
      const response = await axios.get('/api/dashboard/recommendations');
      setRecommendations(response.data.recommendations);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      toast.error("Failed to load AI recommendations");
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  // Get the appropriate icon component for top content
  const getContentIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText':
        return <FileText className="h-4 w-4 text-purple-600" />;
      case 'MessageSquare':
        return <MessageSquare className="h-4 w-4 text-blue-600" />;
      case 'Mail':
        return <Zap className="h-4 w-4 text-green-600" />;
      default:
        return <FileText className="h-4 w-4 text-amber-600" />;
    }
  };

  return (
    <motion.div 
      className="flex flex-col space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <motion.h1 
            className="text-3xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            Welcome back!
          </motion.h1>
          <motion.p 
            className="text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            Here's an overview of your marketing activities.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex gap-2"
        >
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Last 7 days</SelectItem>
              <SelectItem value="monthly">Last 30 days</SelectItem>
              <SelectItem value="yearly">Last 12 months</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoadingStats ? (
          Array(4).fill(0).map((_, index) => (
            <motion.div
              key={`skeleton-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
            >
              <Card className="border-gray-100">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="h-5 w-24 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-4 w-36 bg-gray-200 rounded animate-pulse"></div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
            >
              <Card className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <div className={`rounded-full p-2 ${stat.iconBg}`}>
                    {stat.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="flex items-center text-xs text-muted-foreground mt-1">
                    <span className={`flex items-center ${stat.trend > 0 ? 'text-green-500' : stat.trend < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                      {stat.trend > 0 ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : stat.trend < 0 ? (
                        <TrendingUp className="h-3 w-3 mr-1 transform rotate-180" />
                      ) : (
                        <div className="w-3 h-3 mr-1"></div>
                      )}
                      {stat.trend === 0 ? "No change" : `${Math.abs(stat.trend)}%`}
                    </span>
                    <span className="ml-1">vs last {timeRange === "weekly" ? "week" : timeRange === "monthly" ? "month" : "year"}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
      
      <div className="grid gap-6 md:grid-cols-7">
        <motion.div 
          className="col-span-full md:col-span-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <Card className="border-gray-100">
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle>Marketing Performance</CardTitle>
                  <CardDescription>
                    Content engagement metrics
                  </CardDescription>
                </div>
                <Tabs 
                  defaultValue="views" 
                  value={selectedMetric}
                  onValueChange={setSelectedMetric}
                  className="w-full sm:w-auto"
                >
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="views">Views</TabsTrigger>
                    <TabsTrigger value="engagement">Engagement</TabsTrigger>
                    <TabsTrigger value="conversion">Conversion</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingChart ? (
                <div className="h-[240px] flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />
                </div>
              ) : chartData.length > 0 ? (
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={chartData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{ 
                          background: 'white', 
                          border: '1px solid #f0f0f0',
                          borderRadius: '6px',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey={selectedMetric} 
                        stroke={
                          selectedMetric === "views" ? "#8b5cf6" : 
                          selectedMetric === "engagement" ? "#3b82f6" : 
                          "#10b981"
                        } 
                        strokeWidth={2} 
                        activeDot={{ r: 8 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[240px] flex items-center justify-center flex-col">
                  <p className="text-gray-500">No data available for this time period</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-4"
                    onClick={fetchChartData}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Data
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div 
          className="col-span-full md:col-span-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
        >
          <Card className="border-gray-100 h-full">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Content Distribution</CardTitle>
                  <CardDescription>
                    By type and channel
                  </CardDescription>
                </div>
                <Select value={contentType} onValueChange={setContentType}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Content Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="blog">Blog Posts</SelectItem>
                    <SelectItem value="social">Social Media</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingDistribution ? (
                <div className="h-[240px] flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-gray-400" />
                </div>
              ) : contentDistribution.length > 0 ? (
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={contentDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {contentDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value, name) => [`${value} posts`, name]}
                        contentStyle={{ 
                          background: 'white', 
                          border: '1px solid #f0f0f0',
                          borderRadius: '6px',
                          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[240px] flex items-center justify-center flex-col">
                  <p className="text-gray-500">No content available</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-4"
                    onClick={() => {
                      setContentType('all');
                      fetchContentDistribution();
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Content
                  </Button>
                </div>
              )}
              {contentDistribution.length > 0 && (
                <div className="flex justify-center mt-2 space-x-4 flex-wrap">
                  {contentDistribution.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                      <span className="text-xs">{item.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }}
        >
          <Card className="border-gray-100">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Top Performing Content</CardTitle>
                  <CardDescription>
                    Based on engagement rates
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingTopContent ? (
                <div className="space-y-4">
                  {Array(4).fill(0).map((_, index) => (
                    <div key={`skeleton-${index}`} className="flex items-start justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-md animate-pulse"></div>
                        <div>
                          <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 w-24 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 w-36 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                      </div>
                      <div className="w-16 h-8 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
              ) : topContent.length > 0 ? (
                <div className="space-y-4">
                  {topContent.map((item, index) => (
                    <div key={index} className="flex items-start justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-md ${item.iconBg} mt-1`}>
                          {getContentIcon(item.icon)}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{item.title}</h4>
                          <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                          <div className="flex items-center mt-1 space-x-2">
                            <div className="flex items-center text-xs">
                              <MessageSquare className="h-3 w-3 mr-1 text-gray-400" />
                              {item.comments}
                            </div>
                            <div className="flex items-center text-xs">
                              <Zap className="h-3 w-3 mr-1 text-gray-400" />
                              {item.engagement}%
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <p className="text-gray-500 mb-4">No content available yet</p>
                  <Link href="/dashboard/content">
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Content
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.8 }}
        >
          <Card className="border-gray-100">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>AI Recommendations</CardTitle>
                  <CardDescription>
                    Personalized marketing suggestions
                  </CardDescription>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={fetchRecommendations}
                  disabled={isLoadingRecommendations}
                >
                  {isLoadingRecommendations ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    "Refresh"
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {isLoadingRecommendations ? (
                <div className="space-y-4">
                  {Array(3).fill(0).map((_, index) => (
                    <div key={`skeleton-${index}`} className="rounded-lg p-4 bg-gray-50 border border-gray-100">
                      <div className="h-4 w-36 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-3 w-full bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
              ) : recommendations.length > 0 ? (
                <div className="space-y-4">
                  {recommendations.map((suggestion, index) => (
                    <div 
                      key={index} 
                      className={`rounded-lg p-4 ${suggestion.bgColor} border ${suggestion.borderColor} flex justify-between items-center`}
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{suggestion.title}</p>
                        <p className="text-xs text-gray-600">{suggestion.description}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0">
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <p className="text-gray-500 mb-4">No recommendations available</p>
                  <Button 
                    size="sm"
                    onClick={fetchRecommendations}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Generate Recommendations
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      <motion.div 
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.9 }}
      >
        {quickActions.map((action, index) => (
          <Card key={index} className="border-gray-100 hover:border-purple-200 hover:shadow-md transition-all">
            <Link href={action.href}>
              <CardContent className="p-6">
                <div className="flex gap-4 items-start">
                  <div className={`rounded-lg p-2.5 ${action.iconBg}`}>
                    {action.icon}
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">{action.title}</h3>
                    <p className="text-xs text-gray-600">{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </motion.div>
    </motion.div>
  );
}

// Quick actions
const quickActions = [
  {
    title: "Create Product Images",
    description: "Transform product photos with AI",
    icon: <ImageIcon className="h-5 w-5 text-white" />,
    iconBg: "bg-gradient-to-r from-purple-600 to-blue-500",
    href: "/dashboard/photoshoot",
  },
  {
    title: "Marketing Assistant",
    description: "Get AI-powered marketing advice",
    icon: <MessageSquare className="h-5 w-5 text-white" />,
    iconBg: "bg-gradient-to-r from-blue-500 to-cyan-400",
    href: "/dashboard/chat",
  },
  {
    title: "Voice Sales Agent",
    description: "Configure your AI phone agent",
    icon: <Phone className="h-5 w-5 text-white" />,
    iconBg: "bg-gradient-to-r from-pink-500 to-purple-500",
    href: "/dashboard/voice",
  },
  {
    title: "Generate Content",
    description: "Create blogs, social posts and more",
    icon: <FileText className="h-5 w-5 text-white" />,
    iconBg: "bg-gradient-to-r from-amber-500 to-orange-400",
    href: "/dashboard/content",
  },
];