// app/(marketing)/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { GradientBackground } from "@/components/ui/gradient-background";
import { Sparkles } from "@/components/ui/sparkles";
import { 
  Zap, 
  Image as ImageIcon, 
  MessageSquare, 
  Phone, 
  FileText, 
  BarChart, 
  ChevronRight
} from "lucide-react";

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Background Elements */}
      <GradientBackground />
      
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="container mx-auto flex items-center justify-between px-4 h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
            FlowAI
            </span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="#features" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition">
              Pricing
            </Link>
            <Link href="#testimonials" className="text-sm font-medium text-gray-700 hover:text-purple-600 transition">
              Testimonials
            </Link>
          </nav>
          <div className="flex space-x-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-sm">Log In</Button>
            </Link>
            <Link href="/auth/register">
              <Button className="text-sm bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                Sign Up Free
              </Button>
            </Link>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="relative pt-28 pb-20 md:pt-40 md:pb-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500">
                  AI-Powered Marketing
                </span>
                <br />
                <span>Suite for Startups</span>
              </h1>
            </motion.div>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Transform your marketing with AI. Create stunning content, generate product images, 
              and build customer engagement - all in one platform.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link href="/auth/register">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-base px-8 py-6">
                  Get Started Free
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#demo">
                <Button size="lg" variant="outline" className="text-base px-8 py-6">
                  Watch Demo
                </Button>
              </Link>
            </motion.div>
          </div>
          
          {/* Hero Image/Demo */}
          <motion.div 
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-200">
              <div className="aspect-video bg-gradient-to-br from-indigo-50 to-blue-50 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles>
                    <img 
                      src="/images/dashboard-preview.png" 
                      alt="FlowAI Dashboard Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback if image doesn't exist
                        e.currentTarget.onerror = null;
                        e.currentTarget.style.display = 'none';
                       
                      }}
                    />
                  </Sparkles>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                Powerful AI Features
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to supercharge your startup's marketing efforts
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                Simple, Transparent Pricing
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your startup's needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingData.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`
                  rounded-xl p-8 border ${index === 1 ? 'border-purple-200 shadow-lg' : 'border-gray-200'} 
                  ${index === 1 ? 'bg-gradient-to-b from-white to-purple-50' : 'bg-white'}
                  relative overflow-hidden
                `}
              >
                {index === 1 && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                <h3 className="text-xl font-semibold">{plan.title}</h3>
                <p className="text-gray-500 mt-2 h-12">{plan.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-500">/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Zap className="h-5 w-5 text-purple-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/auth/register">
                    <Button 
                      className={`w-full py-6 ${
                        index === 1 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 text-white' 
                          : 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {index === 1 ? 'Get Started' : 'Choose Plan'}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to transform your marketing?
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Join thousands of startups already using MarketMind to grow their business.
            </p>
            <Link href="/auth/register">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-base">
                Get Started Free
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">MarketMind</h3>
              <p className="text-gray-400">
                AI-powered marketing suite designed to help startups grow faster with less effort.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="#features" className="hover:text-white transition">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition">Roadmap</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition">About</Link></li>
                <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-white transition">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p>© 2025 MarketMind. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white transition">Twitter</Link>
              <Link href="#" className="hover:text-white transition">LinkedIn</Link>
              <Link href="#" className="hover:text-white transition">Facebook</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const featuresData = [
  {
    title: "AI Product Photoshoot",
    description: "Transform basic product photos into professional marketing images with our AI image generation technology.",
    icon: <ImageIcon className="h-6 w-6 text-purple-600" />,
  },
  {
    title: "Marketing Chat Assistant",
    description: "Get instant marketing advice and content suggestions from our AI assistant that knows your brand.",
    icon: <MessageSquare className="h-6 w-6 text-purple-600" />,
  },
  {
    title: "Voice Sales Agent",
    description: "Deploy AI voice agents that can handle customer calls and qualify leads 24/7.",
    icon: <Phone className="h-6 w-6 text-purple-600" />,
  },
  {
    title: "Content Generation",
    description: "Create blogs, social media posts, and email campaigns tailored to your brand voice in seconds.",
    icon: <FileText className="h-6 w-6 text-purple-600" />,
  },
  {
    title: "Email Marketing Engine",
    description: "Design, schedule, and analyze email campaigns with AI-powered optimization.",
    icon: <Zap className="h-6 w-6 text-purple-600" />,
  },
  {
    title: "Competitor Analysis",
    description: "Track your competitors and identify market opportunities with automated market intelligence.",
    icon: <BarChart className="h-6 w-6 text-purple-600" />,
  },
];

const pricingData = [
  {
    title: "Starter",
    description: "For new startups just beginning",
    price: 49,
    features: [
      "AI product images (20/mo)",
      "Marketing chat assistant",
      "Basic content generation",
      "Email campaign tools",
      "Standard support"
    ]
  },
  {
    title: "Professional",
    description: "For growing startups with established needs",
    price: 99,
    features: [
      "AI product images (50/mo)",
      "Advanced marketing assistant",
      "Full content generation suite",
      "Email campaign tools",
      "Voice agent (1 number)",
      "Priority support"
    ]
  },
  {
    title: "Enterprise",
    description: "For scaling startups with complex needs",
    price: 249,
    features: [
      "Unlimited AI product images",
      "Advanced marketing assistant",
      "Full content generation suite",
      "Advanced email campaigns",
      "Voice agents (5 numbers)",
      "Competitor analysis",
      "Dedicated support"
    ]
  }
];