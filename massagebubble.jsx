import React from "react";
import { User, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-start gap-2 sm:gap-4 ${isUser ? "flex-row-reverse" : ""}`}
    >
      {/* Avatar */}
      <div
        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${isUser
            ? "bg-gradient-to-br from-gray-700 to-gray-600 shadow-gray-800/50"
            : "bg-gradient-to-br from-purple-500 to-blue-600 shadow-purple-500/50"
          }`}
      >
        {isUser ? (
          <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        ) : (
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`flex-1 ${isUser ? "flex justify-end" : ""}`}>
        <div
          className={`max-w-full sm:max-w-[28rem] backdrop-blur-xl border rounded-xl sm:rounded-2xl p-3 sm:p-4 break-words whitespace-pre-wrap ${isUser
              ? "bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-500/40 text-white"
              : "bg-white/5 border-white/10 text-white"
            }`}
        >
          <p className="text-sm sm:text-base leading-relaxed">{message.content}</p>

          {message.model_version && (
            <div className="mt-2 text-[10px] sm:text-xs text-gray-400 text-right">
              FlutePexel {message.model_version}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
