// app/(auth)/auth/register/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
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
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Transform your marketing with AI</h3>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="h-5 w-5 mt-0.5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Generate content 10x faster with AI</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="h-5 w-5 mt-0.5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Create professional images from basic product photos</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="h-5 w-5 mt-0.5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Deploy AI voice agents to handle customer calls</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="h-5 w-5 mt-0.5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Get data-driven marketing insights and recommendations</span>
              </li>
            </ul>
            
            <div className="mt-6 p-4 bg-white/10 rounded-lg">
              <div className="flex items-center gap-3">
                <img 
                  src="https://randomuser.me/api/portraits/women/44.jpg" 
                  alt="User" 
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <p className="font-medium">Sarah J.</p>
                  <p className="text-xs opacity-80">Founder, TechStart</p>
                </div>
              </div>
              <p className="mt-2 text-sm italic">
                "FlowAI has completely transformed our marketing. We've increased engagement by 40% while cutting our time investment in half."
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Registration Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Create your account</h2>
            <p className="text-gray-600 mt-2">
              Join thousands of startups using FlowAI
            </p>
          </div>
          
          <RegisterForm />
          
          <p className="text-center text-sm text-gray-600 mt-8">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-purple-600 hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}