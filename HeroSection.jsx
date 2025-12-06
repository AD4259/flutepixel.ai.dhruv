import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 overflow-hidden">
      {/* Subtle gradient background + glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black opacity-70" />
      <div className="absolute -inset-40 bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.2)_0%,transparent_70%)] blur-3xl" />

      <div className="max-w-6xl mx-auto text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 sm:mb-6">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
              <span className="text-xs sm:text-sm text-gray-300">
                Powered by Advanced AI
              </span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 sm:mb-8 leading-tight px-4">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Create. Chat. Generate.
            </span>
          </h1>

          <p className="text-base sm:text-xl md:text-2xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            Experience the future of AI with <span className="text-white font-semibold">FlutePexel</span> — your intelligent companion for conversations, image generation, and creative video production.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
          >
            <Link to={createPageUrl("Chat")} className="w-full sm:w-auto" aria-label="Start Chatting with AI">
              <Button className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all group">
                Start Chatting
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            <Link to={createPageUrl("Generate")} className="w-full sm:w-auto" aria-label="Try AI Image and Video Generation">
              <Button
                variant="outline"
                className="w-full sm:w-auto border-2 border-white/20 bg-white/5 backdrop-blur-xl text-white px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg rounded-xl hover:bg-white/10 transition-all"
              >
                Try Generation
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-12 sm:mt-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
            <img
              loading="lazy"
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop"
              alt="AI Interface Preview"
              className="rounded-xl sm:rounded-2xl shadow-2xl border border-white/10 mx-auto max-w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
