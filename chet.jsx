import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import ChatSidebar from "../components/chat/ChatSidebar";
import MessageBubble from "../components/chat/MessageBubble";
import ChatInput from "../components/chat/ChatInput";

export default function Chat() {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  // Get user
  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
  });

  // Get chat list
  const { data: chats = [] } = useQuery({
    queryKey: ["chats"],
    queryFn: () =>
      base44.entities.Chat.filter({ user_id: user?.id }, "-updated_date"),
    enabled: !!user,
  });

  // Get messages for selected chat
  const { data: messages = [] } = useQuery({
    queryKey: ["messages", selectedChatId],
    queryFn: () =>
      base44.entities.Message.filter({ chat_id: selectedChatId }, "created_date"),
    enabled: !!selectedChatId,
  });

  // --- Create a new chat ---
  const createChatMutation = useMutation({
    mutationFn: async () => {
      if (!user?.id) throw new Error("User not loaded");
      const chat = await base44.entities.Chat.create({
        user_id: user.id,
        title: "New Chat",
        model_version: user.model_version || "1.5",
        last_message: "",
      });
      return chat;
    },
    onSuccess: (newChat) => {
      queryClient.invalidateQueries(["chats"]);
      setSelectedChatId(newChat.id);
    },
  });

  // --- Send a message ---
  const sendMessageMutation = useMutation({
    mutationFn: async ({ chatId, content, attachments }) => {
      try {
        // Create user message
        let messageContent = content;
        if (attachments?.length > 0) {
          messageContent += `\n\n[Attached ${attachments.length} file(s)]`;
        }

        await base44.entities.Message.create({
          chat_id: chatId,
          role: "user",
          content: messageContent,
          model_version: user?.model_version || "1.5",
        });

        setIsTyping(true);

        // Prepare AI response
        const prompt = `You are FlutePexel AI, an advanced AI assistant. User message: ${content}`;
        const fileUrls = attachments?.map((f) => f.url) || [];

        const response = await base44.integrations.Core.InvokeLLM({
          prompt,
          file_urls: fileUrls.length > 0 ? fileUrls : undefined,
        });

        // Create assistant reply
        await base44.entities.Message.create({
          chat_id: chatId,
          role: "assistant",
          content: response,
          model_version: user?.model_version || "1.5",
        });

        // Update chat info
        await base44.entities.Chat.update(chatId, {
          last_message: content.substring(0, 50),
          title: !messages?.length ? content.substring(0, 30) : undefined,
        });
      } finally {
        setIsTyping(false);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["messages", selectedChatId]);
      queryClient.invalidateQueries(["chats"]);
      setInputMessage("");
    },
  });

  const handleSendMessage = (attachments = []) => {
    if (!inputMessage.trim() || !selectedChatId) return;
    sendMessageMutation.mutate({
      chatId: selectedChatId,
      content: inputMessage,
      attachments,
    });
  };

  const handleNewChat = () => {
    createChatMutation.mutate();
  };

  useEffect(() => {
    if (messages?.length > 0 || isTyping) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (chats.length > 0 && !selectedChatId) {
      setSelectedChatId(chats[0].id);
    }
  }, [chats, selectedChatId]);

  // --- Render ---
  return (
    <div className="h-screen flex flex-col md:flex-row pt-14 sm:pt-16">
      <ChatSidebar
        chats={chats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        onNewChat={handleNewChat}
        user={user}
      />

      <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950">
        {selectedChatId ? (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 sm:py-8">
              <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
                {messages.length === 0 && !isTyping && (
                  <div className="text-center py-12 sm:py-20">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                      <span className="text-4xl">✨</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                      Start a Conversation
                    </h2>
                    <p className="text-gray-400 text-lg">
                      Ask me anything, send photos/videos, or use voice!
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}

                {isTyping && (
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">AI</span>
                    </div>
                    <div className="flex-1 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100" />
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-200" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input */}
            <ChatInput
              value={inputMessage}
              onChange={setInputMessage}
              onSend={handleSendMessage}
              disabled={sendMessageMutation.isPending}
              modelVersion={user?.model_version || "1.5"}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                <Plus className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                No Chat Selected
              </h2>
              <p className="text-gray-400 mb-4">Create a new chat to get started</p>
              <Button
                onClick={handleNewChat}
                className="bg-gradient-to-r from-purple-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-xl hover:shadow-purple-500/50 transition-all"
              >
                <Plus className="w-5 h-5 mr-2" />
                New Chat
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
