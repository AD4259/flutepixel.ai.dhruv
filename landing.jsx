import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Sparkles,
  Zap,
  Shield,
  Infinity,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import HeroSection from "./HeroSection.jsx";
import FeatureCard from "./FeatureCard.jsx";
import SubscriptionCard from "./SubscriptionCard.jsx";

export default function Landing() {
  const features = [
    {
      icon: Sparkles,
      title: "Advanced AI Chat",
      description:
        "Engage with FlutePexel AI for intelligent conversations and creative solutions",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Experience instant responses with our optimized AI infrastructure",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description:
        "Your data is encrypted and protected with enterprise-grade security",
    },
    {
      icon: Infinity,
      title: "Unlimited Creativity",
      description:
        "Generate images and videos without limits on premium plans",
    },
  ];

  const plans = [
    {
      name: "Free",
      price: "₹0",
      period: "Forever",
      model: "FlutePexel 1.5",
      generations: "15/day",
      features: [
        "Basic AI chat access",
        "15 daily generations",
        "Standard model (1.5)",
        "Community support",
      ],
      gradient: "from-gray-500 to-gray-700",
      popular: false,
    },
    {
      name: "7-Day Trial",
      price: "₹2",
      period: "7 Days",
      model: "FlutePexel 2.0",
      generations: "Unlimited",
      features: [
        "Advanced AI model 2.0",
        "Unlimited generations",
        "Priority processing",
        "Email support",
        "No commitment",
      ],
      gradient: "from-amber-500 to-orange-600",
      popular: false,
    },
    {
      name: "Premium",
      price: "₹200",
      period: "Per Month",
      model: "FlutePexel 2.0",
      generations: "Unlimited",
      features: [
        "Latest AI model 2.0",
        "Unlimited everything",
        "Priority queue",
        "Premium support",
        "Early feature access",
        "Commercial usage rights",
      ],
      gradient: "from-purple-500 to-blue-600",
      popular: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      {/* Floating Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-[1000ms]" />
      </div>

      <HeroSection />

      {/* Features Section */}
      <section className="relative py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Powerful AI Features
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 px-4">
              Everything you need to unlock your creative potential
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Choose Your Plan
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 px-4">
              Start free, upgrade anytime
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <SubscriptionCard key={index} {...plan} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="backdrop-blur-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl sm:rounded-3xl p-8 sm:p-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Ready to Create?
            </h2>
            <p className="text-lg sm:text-xl text-gray-400 mb-6 sm:mb-8 px-4">
              Join thousands of creators using FlutePexel AI
            </p>
            <Link to={createPageUrl("Chat")}>
              <Button className="bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all flex items-center justify-center">
                Start Creating Now
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
