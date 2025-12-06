import React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function PromptInput({ value, onChange, onGenerate, isGenerating, user, type }) {
  const remaining = (user?.daily_generation_limit || 0) - (user?.daily_generations_used || 0);
  const isLimitReached = user?.subscription_plan === "free" && remaining <= 0;

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
      {/* Free Plan Alert */}
      {user?.subscription_plan === "free" && (
        <Alert className="mb-4 bg-amber-500/10 border-amber-500/30">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          <AlertDescription className="text-amber-200">
            Free Plan: {Math.max(remaining, 0)}/{user.daily_generation_limit} generations remaining today
          </AlertDescription>
        </Alert>
      )}

      {/* Input */}
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Describe the ${type} you want to generate...`}
        className="w-full bg-transparent border-0 text-white placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0 min-h-[120px] text-lg mb-4 resize-none"
        disabled={isGenerating || isLimitReached}
      />

      {/* Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-sm text-gray-400">
          Model: <span className="text-purple-400 font-semibold">FlutePexel {user?.model_version || "1.5"}</span>
        </div>

        <Button
          onClick={onGenerate}
          disabled={isGenerating || !value.trim() || isLimitReached}
          className="flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-xl hover:shadow-purple-500/50 transition-all disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate {type === "image" ? "Image" : "Video"}
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
