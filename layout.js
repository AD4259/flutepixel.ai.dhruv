import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, MessageSquare, Sparkles, CreditCard, LogOut, Shield, Menu, X } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const isLanding = currentPageName === "Landing";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: user } = useQuery({
    queryKey: ["currentUser"],
    queryFn: () => base44.auth.me(),
    enabled: !isLanding,
  });

  if (isLanding) {
    return <div className="min-h-screen">{children}</div>;
  }

  const navItems = [
    { name: "Home", path: "Landing", icon: Home },
    { name: "Chat", path: "Chat", icon: MessageSquare },
    { name: "Generate", path: "Generate", icon: Sparkles },
    { name: "Subscription", path: "Subscription", icon: CreditCard },
  ];

  if (user?.role === "admin") {
    navItems.push({ name: "Admin", path: "AdminDashboard", icon: Shield });
  }

  const planColors = {
    free: "from-gray-500 to-gray-600",
    trial: "from-amber-500 to-orange-600",
    premium: "from-purple-500 to-blue-600",
  };

  const logout = () => {
    base44.auth.logout();
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <style>{`
        :root {
          --primary: 262 83% 58%;
          --primary-foreground: 0 0% 100%;
          --background: 224 71% 4%;
          --foreground: 213 31% 91%;
        }
      `}</style>

      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-950/30 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <Link to={createPageUrl("Landing")} className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/50 group-hover:shadow-purple-500/70 transition-all">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              FlutePexel AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === createPageUrl(item.path);
              return (
                <Link
                  key={item.path}
                  to={createPageUrl(item.path)}
                  className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-lg transition-all text-sm ${isActive ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}

            {user && (
              <div className="flex items-center gap-3">
                <div
                  className={`px-3 py-1 rounded-full bg-gradient-to-r ${planColors[user.subscription_plan || "free"]
                    } text-white text-xs font-semibold shadow-lg`}
                >
                  {user.subscription_plan?.toUpperCase() || "FREE"}
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {user && (
              <div
                className={`px-2 py-1 rounded-full bg-gradient-to-r ${planColors[user.subscription_plan || "free"]
                  } text-white text-xs font-semibold`}
              >
                {user.subscription_plan?.toUpperCase() || "FREE"}
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-white/5 text-white transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 backdrop-blur-xl bg-slate-950/95">
            <div className="px-3 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === createPageUrl(item.path);
                return (
                  <Link
                    key={item.path}
                    to={createPageUrl(item.path)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
              {user && (
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <div className="pt-14 sm:pt-16">{children}</div>
    </div>
  );
}
