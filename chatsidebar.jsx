import React from "react";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare, Crown } from "lucide-react";
import { format } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ChatSidebar({
  chats = [],
  selectedChatId,
  onSelectChat,
  onNewChat,
  user,
}) {
  const planColors = {
    free: "from-gray-500 to-gray-600",
    trial: "from-amber-500 to-orange-600",
    premium: "from-purple-500 to-blue-600",
  };

  return (
    <div className="hidden md:flex w-72 lg:w-80 flex-col border-r border-white/10 backdrop-blur-xl bg-slate-950/50">
      {/* New Chat Button */}
      <div className="p-3 lg:p-4 border-b border-white/10">
        <Button
          onClick={onNewChat}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all text-sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Chats List */}
      <ScrollArea className="flex-1 p-3 lg:p-4">
        <div className="space-y-2">
          {chats.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No chats yet</p>
            </div>
          ) : (
            chats.map((chat) => {
              const isSelected = selectedChatId === chat.id;
              const updatedTime = chat.updated_date
                ? format(new Date(chat.updated_date), "MMM d, h:mm a")
                : "";

              return (
                <button
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  aria-label={`Open chat: ${chat.title || "New Chat"}`}
                  className={`w-full text-left p-3 rounded-xl border transition-all truncate ${isSelected
                      ? "bg-white/10 border-purple-500/50"
                      : "bg-white/5 border-white/5 hover:bg-white/10"
                    }`}
                >
                  <div className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate text-sm mb-1">
                        {chat.title || "New Chat"}
                      </h3>
                      {chat.last_message && (
                        <p className="text-xs text-gray-400 truncate">
                          {chat.last_message}
                        </p>
                      )}
                      {updatedTime && (
                        <p className="text-[10px] text-gray-500 mt-1">
                          {updatedTime}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </ScrollArea>

      {/* User Info Card */}
      {user && (
        <div className="p-3 lg:p-4 border-t border-white/10">
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">
                  {user.full_name?.[0]?.toUpperCase() || "U"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate text-sm">
                  {user.full_name || "User"}
                </p>
                <p className="text-[10px] text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>

            <div
              className={`flex items-center gap-2 px-2 py-1.5 rounded-lg bg-gradient-to-r ${planColors[user.subscription_plan] ||
                planColors.free
                }`}
            >
              <Crown className="w-3 h-3 text-white" />
              <div className="flex-1">
                <p className="text-white text-xs font-semibold">
                  {user.subscription_plan?.toUpperCase() || "FREE"}
                </p>
                <p className="text-white/80 text-[10px]">
                  Model {user.model_version || "1.5"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
