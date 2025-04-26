// components/dashboard/side-nav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Image,
  MessageSquare,
  Phone,
  FileText,
  Mail,
  BarChart,
  Users,
  Settings,
  Zap,
} from "lucide-react";

const sidebarNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard className="mr-2 h-4 w-4" />,
  },
  {
    title: "AI Photoshoot",
    href: "/dashboard/photoshoot",
    icon: <Image className="mr-2 h-4 w-4" />,
  },
  {
    title: "Marketing Chat",
    href: "/dashboard/chat",
    icon: <MessageSquare className="mr-2 h-4 w-4" />,
  },
  {
    title: "Voice Agent",
    href: "/dashboard/voice",
    icon: <Phone className="mr-2 h-4 w-4" />,
  },
  {
    title: "Content Generator",
    href: "/dashboard/content",
    icon: <FileText className="mr-2 h-4 w-4" />,
  },
  {
    title: "Email Marketing",
    href: "/dashboard/email",
    icon: <Mail className="mr-2 h-4 w-4" />,
  },
  {
    title: "Analytics",
    href: "/dashboard/analytics",
    icon: <BarChart className="mr-2 h-4 w-4" />,
  },
  {
    title: "Competition",
    href: "/dashboard/competition",
    icon: <Users className="mr-2 h-4 w-4" />,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: <Settings className="mr-2 h-4 w-4" />,
  },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-2 py-6 px-3">
      <div className="mb-4 px-4">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Main
        </h3>
      </div>
      
      <div className="relative">
        {sidebarNavItems.map((item, index) => {
          const isActive = pathname === item.href;
          
          return (
            <motion.div 
              key={item.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className="relative block"
              >
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start py-2 mb-1 relative",
                    isActive ? "text-purple-600" : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-purple-600 rounded-r-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  {isActive ? (
                    <span className="text-purple-600">{item.icon}</span>
                  ) : (
                    <span>{item.icon}</span>
                  )}
                  {item.title}
                  
                  {item.title === "AI Photoshoot" && (
                    <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-[10px] font-medium text-white">
                      <Zap className="h-3 w-3" />
                    </span>
                  )}
                </Button>
              </Link>
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-auto px-3 py-4">
        <div className="rounded-lg bg-gradient-to-r from-purple-100 to-blue-100 p-4">
          <h4 className="font-medium text-sm mb-2">Upgrade to Pro</h4>
          <p className="text-xs text-gray-600 mb-3">
            Unlock advanced features and increase usage limits
          </p>
          <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
            Upgrade
          </Button>
        </div>
      </div>
    </div>
  );
}