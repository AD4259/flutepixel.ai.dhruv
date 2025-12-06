import React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Image, Video, Mic } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, disabled, modelVersion }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="border-t border-white/10 backdrop-blur-xl bg-slate-950/50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4 shadow-2xl">
          <Textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="w-full bg-transparent border-0 resize-none text-white placeholder:text-gray-500 focus-visible:ring-0 min-h-[60px] text-sm sm:text-base"
            disabled={disabled}
          />

          <div className="flex items-center justify-between mt-3">
            {/* Media Buttons */}
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                aria-label="Upload Image"
              >
                <Image className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                aria-label="Upload Video"
              >
                <Video className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                aria-label="Record Audio"
              >
                <Mic className="w-5 h-5" />
              </Button>
            </div>

            {/* Send Button */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 sm:text-sm">
                FlutePexel {modelVersion}
              </span>

              <Button
                onClick={onSend}
                disabled={disabled || !value.trim()}
                className="flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 p-2"
                aria-label="Send Message"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
