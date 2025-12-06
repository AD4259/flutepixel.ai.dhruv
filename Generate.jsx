import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Image as ImageIcon, Video } from "lucide-react";

import PromptInput from "../components/generate/PromptInput";
import GenerationGrid from "../components/generate/GenerationGrid";

export default function Generate() {
  const [activeTab, setActiveTab] = useState("image");
  const [prompt, setPrompt] = useState("");
  const queryClient = useQueryClient();

  // Fetch current user
  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  // Fetch generations (only when user is available)
  const { data: generations = [] } = useQuery({
    queryKey: ["generations", user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      return base44.entities.Generation.filter(
        { user_id: user.id },
        "-created_date",
        50
      );
    },
    enabled: !!user,
  });

  // Generate AI output (image or video)
  const generateMutation = useMutation({
    mutationFn: async ({ type, prompt }) => {
      if (!user?.id) throw new Error("User not loaded");

      // Limit check for free plan users
      if (
        user.subscription_plan === "free" &&
        (user.daily_generations_used || 0) >= (user.daily_generation_limit || 15)
      ) {
        throw new Error("Daily generation limit reached. Upgrade to continue.");
      }

      // Choose correct generator
      const generator =
        type === "video"
          ? base44.integrations.Core.GenerateVideo
          : base44.integrations.Core.GenerateImage;

      const { url } = await generator({ prompt });

      // Save generation
      await base44.entities.Generation.create({
        user_id: user.id,
        type,
        prompt,
        result_url: url,
        model_version: user.model_version || "1.5",
        settings: {},
      });

      // Update user usage stats
      await base44.auth.updateMe({
        daily_generations_used: (user.daily_generations_used || 0) + 1,
        total_generations: (user.total_generations || 0) + 1,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["generations"]);
      queryClient.invalidateQueries(["currentUser"]);
      setPrompt("");
    },
  });

  // Trigger generation
  const handleGenerate = () => {
    if (!prompt.trim() || !user) return;
    generateMutation.mutate({ type: activeTab, prompt });
  };

  // Filter displayed generations
  const filteredGenerations = (generations || []).filter(
    (g) => g.type === activeTab
  );

  return (
    <div className="min-h-screen px-3 sm:px-6 py-6 sm:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-3 sm:mb-4 px-4">
            AI Generation Studio
          </h1>
          <p className="text-base sm:text-xl text-gray-400 px-4">
            Create stunning visuals with the power of AI
          </p>
        </div>

        {/* Tabs + Input */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-12">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="mb-6 sm:mb-8"
          >
            <TabsList className="grid w-full grid-cols-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-1">
              <TabsTrigger
                value="image"
                className="rounded-lg text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Image Generation</span>
                <span className="sm:hidden">Image</span>
              </TabsTrigger>
              <TabsTrigger
                value="video"
                className="rounded-lg text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
              >
                <Video className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Video Generation</span>
                <span className="sm:hidden">Video</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onGenerate={handleGenerate}
            isGenerating={generateMutation.isPending}
            user={user}
            type={activeTab}
          />
        </div>

        {/* Generation results */}
        <GenerationGrid
          generations={filteredGenerations}
          isLoading={generateMutation.isPending}
        />
      </div>
    </div>
  );
}
