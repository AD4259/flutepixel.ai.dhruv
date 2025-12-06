import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function SubscriptionCard({
  name,
  price,
  period,
  model,
  generations,
  features,
  gradient,
  popular,
  index
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      aria-label={`${name} Subscription Plan`}
      className={`relative ${popular ? "md:-mt-8" : ""}`}
    >
      {popular && (
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-bold shadow-lg shadow-amber-500/40">
            <Star className="w-4 h-4" />
            Most Popular
          </div>
        </motion.div>
      )}

      <div
        className={`relative h-full p-8 rounded-2xl backdrop-blur-xl bg-white/5 border-2 ${popular ? "border-purple-500/50" : "border-white/10"
          } hover:border-purple-500/50 transition-all group overflow-hidden`}
      >
        {/* Animated Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 animate-gradient transition-all rounded-2xl`}
        />

        <div className="relative">
          <div
            className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${gradient} text-white text-xs font-bold mb-4`}
          >
            {model}
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>

          <div className="mb-6">
            <span className="text-5xl font-bold text-white">{price}</span>
            <span className="text-gray-400 ml-2">/ {period}</span>
          </div>

          <div className="mb-6 p-3 rounded-lg bg-white/5 border border-white/10">
            <div className="text-sm text-gray-400">Daily Generations</div>
            <div className="text-xl font-bold text-white">{generations}</div>
          </div>

          <ul className="space-y-3 mb-8">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{feature}</span>
              </li>
            ))}
          </ul>

          <Link to={createPageUrl("Subscription")} className="block group">
            <Button
              className={`w-full py-6 rounded-xl font-semibold relative overflow-hidden ${popular
                  ? `bg-gradient-to-r ${gradient} text-white`
                  : "bg-white/10 text-white hover:bg-white/20"
                } transition-all`}
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
