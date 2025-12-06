import React from "react";
import { Download, ExternalLink, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function GenerationGrid({ generations = [], isLoading }) {
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Your Generations</h2>

      {/* Empty State */}
      {!isLoading && generations.length === 0 ? (
        <div className="text-center py-20 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/50">
            <span className="text-4xl">🎨</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No generations yet</h3>
          <p className="text-gray-400">Start creating amazing content with AI</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generations.map((gen, index) => (
            <motion.div
              key={gen.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all"
            >
              {/* Image Preview */}
              <div className="aspect-square relative overflow-hidden bg-gray-900">
                <img
                  src={gen.result_url}
                  alt={gen.prompt || "Generated content"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-white/20 backdrop-blur-xl text-white hover:bg-white/30"
                      onClick={() => window.open(gen.result_url, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-white/20 backdrop-blur-xl text-white hover:bg-white/30"
                      onClick={() => {
                        const link = document.createElement("a");
                        link.href = gen.result_url;
                        link.download = "generation.png";
                        link.click();
                      }}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              </div>

              {/* Prompt & Meta */}
              <div className="p-4">
                <p className="text-white text-sm line-clamp-2 mb-2" title={gen.prompt}>
                  {gen.prompt || "No prompt provided"}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {gen.created_date
                      ? format(new Date(gen.created_date), "MMM d, h:mm a")
                      : "Unknown date"}
                  </div>
                  <span className="text-purple-400">v{gen.model_version || "1.5"}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Optional Loading State */}
      {isLoading && (
        <div className="text-center py-10 text-gray-400">
          Loading generations...
        </div>
      )}
    </div>
  );
}
