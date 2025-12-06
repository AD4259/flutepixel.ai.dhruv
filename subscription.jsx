import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Crown, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

import PlanCard from "../components/subscription/PlanCard";
import PaymentModal from "../components/subscription/PaymentModal";

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const queryClient = useQueryClient();

  // Fetch current user
  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  }); 

  // Upgrade / downgrade mutation
  const upgradeMutation = useMutation({
    mutationFn: async (plan) => {
      if (!user) throw new Error("User not found");
      if (plan === user.subscription_plan) return; // no-op if same plan

      const now = new Date();
      const updates = { subscription_plan: plan };

      // Plan-specific configuration
      if (plan === "free") {
        updates.model_version = "1.5";
        updates.daily_generation_limit = 15;
        updates.trial_end_date = null;
        updates.premium_end_date = null;
      } else if (plan === "trial") {
        const endDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        updates.trial_start_date = now.toISOString();
        updates.trial_end_date = endDate.toISOString();
        updates.model_version = "2.0";
        updates.daily_generation_limit = 999999;
      } else if (plan === "premium") {
        const endDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
        updates.premium_start_date = now.toISOString();
        updates.premium_end_date = endDate.toISOString();
        updates.model_version = "2.0";
        updates.daily_generation_limit = 999999;
      }

      try {
        await base44.auth.updateMe(updates);
      } catch (error) {
        console.error("Upgrade failed:", error);
        throw new Error("Unable to update your subscription. Please try again.");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["currentUser"]);
      setShowPayment(false);
      setSelectedPlan(null);
    },
  });

  // Subscription plans
  const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      period: "Forever",
      description: "Perfect for trying out FlutePexel AI",
      icon: Zap,
      features: [
        "Basic AI chat access",
        "15 daily generations",
        "Standard model (1.5)",
        "Community support",
        "Basic features",
      ],
      gradient: "from-gray-500 to-gray-700",
      current: user?.subscription_plan === "free",
    },
    {
      id: "trial",
      name: "7-Day Trial",
      price: "₹2",
      period: "7 Days",
      description: "Experience the full power risk-free",
      icon: Star,
      features: [
        "Advanced AI model 2.0",
        "Unlimited generations",
        "Priority processing",
        "Email support",
        "No commitment",
        "Full feature access",
      ],
      gradient: "from-amber-500 to-orange-600",
      popular: true,
      current: user?.subscription_plan === "trial",
    },
    {
      id: "premium",
      name: "Premium",
      price: "₹200",
      period: "Per Month",
      description: "For serious creators and professionals",
      icon: Crown,
      features: [
        "Latest AI model 2.0",
        "Unlimited everything",
        "Priority queue",
        "Premium support",
        "Early feature access",
        "Commercial usage rights",
        "API access",
        "Custom training",  
      ],
      gradient: "from-purple-500 to-blue-600",
      current: user?.subscription_plan === "premium",
    },
  ];

  const handleSelectPlan = (plan) => {
    if (upgradeMutation.isPending) return;
    if (plan.id === "free") {
      upgradeMutation.mutate("free");
    } else {
      setSelectedPlan(plan);
      setShowPayment(true);
    }
  };

  return (
    <div className="min-h-screen px-3 sm:px-6 py-6 sm:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 px-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Choose Your Plan
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto px-4">
            Unlock the full potential of FlutePexel AI. Start free, upgrade anytime.
          </p>

          {user && (
            <div className="mt-6 sm:mt-8 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-sm">
              <div
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${plans.find((p) => p.id === user.subscription_plan)?.gradient ||
                  "from-gray-500 to-gray-600"
                  }`}
              />
              <span className="text-white font-medium">
                Current Plan: {user.subscription_plan?.toUpperCase() || "FREE"}
              </span>
            </div>
          )}
        </motion.div>

        {/* Plan Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {plans.map((plan, index) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              index={index}
              onSelect={() => handleSelectPlan(plan)}
              isProcessing={upgradeMutation.isPending}
            />
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">
            Feature Comparison
          </h2>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-gray-400">Feature</th>
                    <th className="text-center py-4 px-4 text-white">Free</th>
                    <th className="text-center py-4 px-4 text-white">Trial</th>
                    <th className="text-center py-4 px-4 text-white">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "AI Model Version", free: "1.5", trial: "2.0", premium: "2.0" },
                    { name: "Daily Generations", free: "15", trial: "Unlimited", premium: "Unlimited" },
                    { name: "Chat Access", free: true, trial: true, premium: true },
                    { name: "Priority Processing", free: false, trial: true, premium: true },
                    { name: "Commercial Usage", free: false, trial: false, premium: true },
                    { name: "API Access", free: false, trial: false, premium: true },
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-white/5">
                      <td className="py-4 px-4 text-gray-300">{row.name}</td>
                      {["free", "trial", "premium"].map((col) => (
                        <td key={col} className="text-center py-4 px-4">
                          {typeof row[col] === "boolean" ? (
                            row[col] ? (
                              <Check className="w-5 h-5 text-green-400 mx-auto" />
                            ) : (
                              <span className="text-gray-600">-</span>
                            )
                          ) : (
                            <span className="text-white">{row[col]}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Payment Modal */}
      {showPayment && selectedPlan && (
        <PaymentModal
          plan={selectedPlan}
          onClose={() => setShowPayment(false)}
          onConfirm={() => upgradeMutation.mutate(selectedPlan.id)}
          isProcessing={upgradeMutation.isPending}
        />
      )}
    </div>
  );
}
