// app/(auth)/auth/login/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Branding */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-purple-600 to-blue-500 p-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto text-white"
        >
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">FlowAI</h1>
            <p className="text-lg md:text-xl opacity-90">
              AI-Powered Marketing Suite for Startups
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 12V6H16V12H20ZM22 20H2V18H22V20ZM13 2H11V10H13V2ZM8 8H4V12H8V8Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">AI-Powered Content</h3>
                <p className="text-sm opacity-80">Generate professional marketing content in seconds</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Stunning Visuals</h3>
                <p className="text-sm opacity-80">Transform product photos into professional marketing images</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 4V11H5.17L4 12.17V4H15ZM16 2H3C2.45 2 2 2.45 2 3V17L6 13H16C16.55 13 17 12.55 17 12V3C17 2.45 16.55 2 16 2ZM21 6H19V15H6V17C6 17.55 6.45 18 7 18H18L22 22V7C22 6.45 21.55 6 21 6Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">AI Voice Agents</h3>
                <p className="text-sm opacity-80">Let AI handle customer calls and qualify leads 24/7</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Welcome back</h2>
            <p className="text-gray-600 mt-2">
              Sign in to your account to continue
            </p>
          </div>
          
          <LoginForm />
          
          <p className="text-center text-sm text-gray-600 mt-8">
            Don't have an account?{" "}
            <Link href="/auth/register" className="text-purple-600 hover:underline font-medium">
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}