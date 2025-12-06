import React from "react";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanCard({ plan, index, onSelect, isProcessing }) {
  const Icon = plan.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`relative ${plan.popular ? "md:-mt-8" : ""}`}
    >
      {/* Most Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-bold shadow-lg">
            <Star className="w-4 h-4" />
            Most Popular
          </div>
        </div>
      )}

      <div
        className={`relative h-full p-8 rounded-2xl backdrop-blur-xl border-2 overflow-hidden group transition-all ${plan.current
            ? "border-green-500/50"
            : plan.popular
              ? "border-purple-500/50"
              : "border-white/10"
          } hover:border-purple-500/50`}
      >
        {/* Gradient overlay on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 transition-all rounded-2xl`}
        />

        <div className="relative">
          {/* Plan Header */}
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${plan.gradient} text-white font-bold`}
            >
              <Icon className="w-5 h-5" />
              <span>{plan.name}</span>
            </div>

            {plan.current && (
              <div className="ml-2 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                Current Plan
              </div>
            )}
          </div>

          {/* Price */}
          <div className="mb-2">
            <span className="text-5xl font-bold text-white">{plan.price}</span>
            <span className="text-gray-400 ml-2">/ {plan.period}</span>
          </div>

          {/* Description */}
          <p className="text-gray-400 mb-8">{plan.description}</p>

          {/* Features */}
          <ul className="space-y-3 mb-8">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <Button
            onClick={onSelect}
            disabled={isProcessing || plan.current}
            className={`w-full py-6 rounded-xl font-semibold transition-all ${plan.current
                ? "bg-green-500/20 text-green-400 cursor-not-allowed"
                : plan.popular
                  ? `bg-gradient-to-r ${plan.gradient} text-white hover:shadow-2xl hover:shadow-purple-500/50`
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
          >
            {plan.current
              ? "Active Plan"
              : isProcessing
                ? "Processing..."
                : "Select Plan"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
