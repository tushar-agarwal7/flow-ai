// app/(dashboard)/dashboard/settings/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { 
  User, 
  Building2, 
  Palette, 
  Lock, 
  Bell, 
  CreditCard, 
  Users, 
  Globe, 
  Upload, 
  Check, 
  Loader2,
  Moon,
  Save,
  Key,
  X,
  Eye,
  EyeOff,
  RefreshCw
} from "lucide-react";

// Types for our settings data
interface UserProfileSettings {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  bio: string;
}

interface CompanySettings {
  id: string;
  name: string;
  website: string | null;
  industry: string | null;
  size: string | null;
  logo: string | null;
  primaryColor: string | null;
  missionStatement: string | null;
  targetAudience: string | null;
}

interface NotificationSettings {
  emailNotifications: boolean;
  marketingEmails: boolean;
  activityDigest: boolean;
  newFeatures: boolean;
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
  loginHistory: Array<{
    date: string;
    device: string;
    location: string;
    ip: string;
  }>;
}


interface TeamMember {
  id: string;
  name: string | null;
  email: string;
  role: string;
  avatar: string | null;
  status: string;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for different setting sections
  const [userProfile, setUserProfile] = useState<UserProfileSettings | null>(null);
  const [company, setCompany] = useState<CompanySettings | null>(null);
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    marketingEmails: false,
    activityDigest: true,
    newFeatures: true,
  });
  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorEnabled: false,
    loginHistory: [],
  });
  const [team, setTeam] = useState<TeamMember[]>([]);
  
  // For password change
  const [newPassword, setNewPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  
  // For team member invitation
  const [newTeamMember, setNewTeamMember] = useState({
    email: "",
    role: "Viewer",
  });

  // Password visibility toggle
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  
  // File inputs for avatar and logo
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  
  const router = useRouter();

  // Fetch all required data when the component mounts
  useEffect(() => {
    const fetchAllData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Fetch in parallel for better performance
        await Promise.all([
          fetchUserProfile(),
          fetchCompanyData(),
        //   fetchSecurityData(),
          fetchNotificationSettings(),
        ]);
      } catch (err) {
        console.error("Error fetching settings data:", err);
        setError("Failed to load settings. Please try again.");
        toast.error("Failed to load settings");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAllData();
  }, []);

  // Individual fetch functions
  const fetchUserProfile = async () => {
    try {
      const response = await fetch("/api/user/profile");
      
      if (!response.ok) {
        throw new Error("Failed to fetch user profile");
      }
      
      const data = await response.json();
      setUserProfile(data.user);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      throw error;
    }
  };
  
  const fetchCompanyData = async () => {
    try {
      const response = await fetch("/api/company/profile");
      
      if (!response.ok) {
        throw new Error("Failed to fetch company data");
      }
      
      const data = await response.json();
      setCompany(data.company);
    } catch (error) {
      console.error("Error fetching company data:", error);
      throw error;
    }
  };
    
  const fetchSecurityData = async () => {
    try {
      const response = await fetch("/api/user/security");
      
      if (!response.ok) {
        throw new Error("Failed to fetch security data");
      }
      
      const data = await response.json();
      setSecurity({
        twoFactorEnabled: data.twoFactorEnabled || false,
        loginHistory: data.loginHistory || [],
      });
    } catch (error) {
      console.error("Error fetching security data:", error);
      // Don't throw here, just use default values
    }
  };

  
  const fetchNotificationSettings = async () => {
    try {
      const response = await fetch("/api/user/notifications");
      
      if (!response.ok) {
        throw new Error("Failed to fetch notification settings");
      }
      
      const data = await response.json();
      setNotifications(data.notifications);
    } catch (error) {
      console.error("Error fetching notification settings:", error);
      // Don't throw here, just use default values
    }
  };

  // Handler functions for each section
  const handleUserProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!userProfile) return;
    
    const { name, value } = e.target;
    setUserProfile((prev) => prev ? { ...prev, [name]: value } : null);
  };
  
  const handleCompanyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!company) return;
    
    const { name, value } = e.target;
    setCompany((prev) => prev ? { ...prev, [name]: value } : null);
  };
  
  const handleNotificationChange = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  };
  
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewPassword((prev) => ({ ...prev, [name]: value }));
  };
  

  
  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  // Handle file uploads
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatarFile(e.target.files[0]);
      
      // Create a preview if needed
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (userProfile) {
          setUserProfile({
            ...userProfile,
            avatar: reader.result as string,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setLogoFile(e.target.files[0]);
      
      // Create a preview if needed
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (company) {
          setCompany({
            ...company,
            logo: reader.result as string,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save handlers for each section
  const saveUserProfile = async () => {
    if (!userProfile) return;
    
    setIsSaving(true);
    
    try {
      const formData = new FormData();
      formData.append('name', userProfile.name);
      formData.append('bio', userProfile.bio);
      
      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }
      
      const response = await fetch("/api/user/profile", {
        method: "PUT",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error("Failed to update profile");
      }
      
      toast.success("Profile updated successfully");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };
  
  const saveCompanySettings = async () => {
    if (!company) return;
    
    setIsSaving(true);
    
    try {
      const formData = new FormData();
      formData.append('name', company.name);
      formData.append('website', company.website || '');
      formData.append('industry', company.industry || '');
      formData.append('size', company.size || '');
      formData.append('primaryColor', company.primaryColor || '');
      formData.append('missionStatement', company.missionStatement || '');
      formData.append('targetAudience', company.targetAudience || '');
      
      if (logoFile) {
        formData.append('logo', logoFile);
      }
      
      const response = await fetch("/api/company/profile", {
        method: "PUT",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error("Failed to update company settings");
      }
      
      toast.success("Company settings updated successfully");
    } catch (error) {
      console.error("Error updating company settings:", error);
      toast.error("Failed to update company settings");
    } finally {
      setIsSaving(false);
    }
  };
  
  const saveNotificationSettings = async () => {
    setIsSaving(true);
    
    try {
      const response = await fetch("/api/user/notifications", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(notifications),
      });
      
      if (!response.ok) {
        throw new Error("Failed to update notification preferences");
      }
      
      toast.success("Notification preferences updated");
    } catch (error) {
      console.error("Error updating notification preferences:", error);
      toast.error("Failed to update notification preferences");
    } finally {
      setIsSaving(false);
    }
  };
  
  const toggleTwoFactor = async (enabled: boolean) => {
    setIsSaving(true);
    
    try {
      const response = await fetch("/api/user/security/two-factor", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ enabled }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to update two-factor authentication");
      }
      
      setSecurity(prev => ({
        ...prev,
        twoFactorEnabled: enabled,
      }));
      
      toast.success(enabled 
        ? "Two-factor authentication enabled" 
        : "Two-factor authentication disabled"
      );
    } catch (error) {
      console.error("Error updating two-factor:", error);
      toast.error("Failed to update two-factor authentication");
    } finally {
      setIsSaving(false);
    }
  };
  
  const changePassword = async () => {
    setIsSaving(true);
    
    try {
      // Validate password
      if (newPassword.new !== newPassword.confirm) {
        toast.error("New passwords don't match");
        return;
      }
      
      if (newPassword.new.length < 8) {
        toast.error("Password must be at least 8 characters long");
        return;
      }
      
      const response = await fetch("/api/user/security/password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: newPassword.current,
          newPassword: newPassword.new,
        }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to change password");
      }
      
      // Reset form
      setNewPassword({
        current: "",
        new: "",
        confirm: "",
      });
      
      toast.success("Password changed successfully");
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error((error as Error).message || "Failed to change password");
    } finally {
      setIsSaving(false);
    }
  };
  




  // Show loading state
  if (isLoading) {
    return (
      <div className="flex flex-col space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>
        
        <div className="flex items-center justify-center h-[400px]">
          <div className="flex flex-col items-center">
            <Loader2 className="h-12 w-12 animate-spin text-purple-600 mb-4" />
            <p className="text-gray-500">Loading settings...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="flex flex-col space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>
        
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <div className="text-red-500 mb-4">
              <X className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium mb-2">Failed to load settings</h3>
            <p className="text-muted-foreground mb-4">
              {error}
            </p>
            <Button 
              onClick={() => window.location.reload()}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
        <TabsList className="grid grid-cols-3 md:grid-cols-4 max-w-4xl mx-auto">
          <TabsTrigger value="profile" className="flex items-center">
            <User className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="company" className="flex items-center">
            <Building2 className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Company</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center">
            <Bell className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center">
            <Lock className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
       
     
        </TabsList>
        
        {/* Profile Settings */}
        <TabsContent value="profile">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>User Profile</CardTitle>
                <CardDescription>
                  Manage your personal information and preferences
                </CardDescription>
              </CardHeader>
              {userProfile && (
                <>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex flex-col items-center space-y-4">
                        <Avatar className="h-32 w-32 border-2 border-gray-200">
                          <AvatarImage src={userProfile.avatar || ""} alt={userProfile.name} />
                          <AvatarFallback className="text-4xl bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                            {userProfile.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <label className="cursor-pointer">
                          {/* <Button variant="outline" size="sm" className="flex items-center" >
                            <Upload className="mr-2 h-4 w-4" />
                            Change Avatar
                          </Button> */}
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleAvatarChange}
                          />
                        </label>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              name="name"
                              value={userProfile.name}
                              onChange={handleUserProfileChange}
                              className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={userProfile.email}
                              readOnly // Email cannot be changed
                              className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-gray-50"
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            name="bio"
                            value={userProfile.bio}
                            onChange={handleUserProfileChange}
                            rows={4}
                            className="resize-none transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          <p className="text-xs text-gray-500">
                            Tell us a little about yourself. This will be displayed on your profile.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                
                  </CardContent>
                  <CardFooter className="flex justify-end border-t p-6">
                    <Button 
                      onClick={saveUserProfile} 
                      disabled={isSaving}
                      className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </>
              )}
            </Card>
          </motion.div>
        </TabsContent>
        
        {/* Company Settings */}
        <TabsContent value="company">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Company Profile</CardTitle>
                <CardDescription>
                  Update your company information and branding
                </CardDescription>
              </CardHeader>
              {company && (
                <>
                  <CardContent className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex flex-col items-center space-y-4">
                        <div className="h-32 w-32 rounded-xl flex items-center justify-center border-2 border-gray-200 overflow-hidden">
                          {company.logo ? (
                            <img 
                              src={company.logo} 
                              alt={company.name} 
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Building2 className="h-16 w-16 text-gray-300" />
                          )}
                        </div>
                        <label className="cursor-pointer">
                          {/* <Button variant="outline" size="sm" className="flex items-center" >
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Logo
                          </Button> */}
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleLogoChange}
                          />
                        </label>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="companyName">Company Name</Label>
                            <Input
                              id="companyName"
                              name="name"
                              value={company.name}
                              onChange={handleCompanyChange}
                              className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="website">Website</Label>
                            <Input
                              id="website"
                              name="website"
                              value={company.website || ""}
                              onChange={handleCompanyChange}
                              className="transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="industry">Industry</Label>
                            <Select 
                              value={company.industry || ""} 
                              onValueChange={(value) => setCompany({ ...company, industry: value })}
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
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="company-size">Company Size</Label>
                            <Select 
                              value={company.size || ""} 
                              onValueChange={(value) => setCompany({ ...company, size: value })}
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
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="primary-color" className="text-sm font-medium flex items-center">
                            <Palette className="h-4 w-4 mr-2 text-gray-500" />
                            Primary Brand Color
                          </Label>
                          <div className="flex gap-3">
                            <div 
                              className="w-12 h-10 rounded-md border cursor-pointer flex items-center justify-center overflow-hidden"
                              style={{ backgroundColor: company.primaryColor || "#8b5cf6" }}
                            >
                              <Input 
                                id="primary-color" 
                                type="color" 
                                className="w-16 h-16 cursor-pointer opacity-0 absolute"
                                value={company.primaryColor || "#8b5cf6"}
                                onChange={(e) => setCompany({ ...company, primaryColor: e.target.value })}
                              />
                            </div>
                            <Input 
                              type="text" 
                              value={company.primaryColor || "#8b5cf6"}
                              onChange={(e) => setCompany({ ...company, primaryColor: e.target.value })}
                              className="flex-1 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                            />
                          </div>
                          <p className="text-xs text-gray-500">This color will be used in your AI-generated visuals</p>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="missionStatement">Mission Statement</Label>
                          <Textarea
                            id="missionStatement"
                            name="missionStatement"
                            value={company.missionStatement || ""}
                            onChange={handleCompanyChange}
                            rows={3}
                            className="resize-none transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          <p className="text-xs text-gray-500">
                            This helps our AI understand your brand voice
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="targetAudience">Target Audience</Label>
                          <Textarea
                            id="targetAudience"
                            name="targetAudience"
                            value={company.targetAudience || ""}
                            onChange={handleCompanyChange}
                            rows={3}
                            className="resize-none transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          <p className="text-xs text-gray-500">
                            AI will target content specifically for this audience
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end border-t p-6">
                    <Button 
                      onClick={saveCompanySettings} 
                      disabled={isSaving}
                      className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </CardFooter>
                </>
              )}
            </Card>
          </motion.div>
        </TabsContent>
        
        {/* Notification Settings */}
        <TabsContent value="notifications">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  Configure how you want to be notified
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b pb-4">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-gray-500">Receive system notifications via email</p>
                    </div>
                    <Switch 
                      checked={notifications.emailNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between border-b pb-4">
                    <div>
                      <h4 className="font-medium">Marketing Emails</h4>
                      <p className="text-sm text-gray-500">Receive marketing emails and newsletters</p>
                    </div>
                    <Switch 
                      checked={notifications.marketingEmails}
                      onCheckedChange={(checked) => handleNotificationChange('marketingEmails', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between border-b pb-4">
                    <div>
                      <h4 className="font-medium">Activity Digest</h4>
                      <p className="text-sm text-gray-500">Weekly summary of your account activity</p>
                    </div>
                    <Switch 
                      checked={notifications.activityDigest}
                      onCheckedChange={(checked) => handleNotificationChange('activityDigest', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">New Features</h4>
                      <p className="text-sm text-gray-500">Get notified when we launch new features</p>
                    </div>
                    <Switch 
                      checked={notifications.newFeatures}
                      onCheckedChange={(checked) => handleNotificationChange('newFeatures', checked)}
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end border-t p-6">
                <Button 
                  onClick={saveNotificationSettings} 
                  disabled={isSaving}
                  className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </TabsContent>
        
        {/* Security Settings */}
        <TabsContent value="security">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle>Password</CardTitle>
                <CardDescription>
                  Change your password or enable two-factor authentication
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <div className="relative">
                      <Input
                        id="current-password"
                        name="current"
                        type={showPasswords.current ? "text" : "password"}
                        value={newPassword.current}
                        onChange={handlePasswordChange}
                        className="pr-10 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('current')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.current ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <div className="relative">
                      <Input
                        id="new-password"
                        name="new"
                        type={showPasswords.new ? "text" : "password"}
                        value={newPassword.new}
                        onChange={handlePasswordChange}
                        className="pr-10 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('new')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.new ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        name="confirm"
                        type={showPasswords.confirm ? "text" : "password"}
                        value={newPassword.confirm}
                        onChange={handlePasswordChange}
                        className="pr-10 transition-all focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('confirm')}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      >
                        {showPasswords.confirm ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500">
                      Password must be at least 8 characters long
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end border-t p-6">
                <Button 
                  onClick={changePassword} 
                  disabled={isSaving}
                  className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <Key className="mr-2 h-4 w-4" />
                      Change Password
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
            
         
       
          </motion.div>
        </TabsContent>
        
      
        
    
      </Tabs>
    </div>
  );
}
