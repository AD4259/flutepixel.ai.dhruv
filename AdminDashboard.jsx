import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Shield, Users, Crown, Mail, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const [selectedPlan, setSelectedPlan] = useState("all");
  const queryClient = useQueryClient();

  const { data: currentUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['allUsers'],
    queryFn: () => base44.entities.User.list('-created_date'),
    enabled: currentUser?.role === 'admin',
  });

  const updateUserMutation = useMutation({
    mutationFn: async ({ userId, updates }) => {
      await base44.entities.User.update(userId, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allUsers']);
    },
  });

  if (currentUser?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Access denied. This page is only available to administrators.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const handleChangePlan = (userId, newPlan) => {
    const updates = { subscription_plan: newPlan };

    if (newPlan === 'trial') {
      const now = new Date();
      const endDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      updates.trial_start_date = now.toISOString();
      updates.trial_end_date = endDate.toISOString();
      updates.model_version = '2.0';
      updates.daily_generation_limit = 15;
    } else if (newPlan === 'premium') {
      const now = new Date();
      const endDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      updates.premium_end_date = endDate.toISOString();
      updates.model_version = '2.0';
      updates.daily_generation_limit = 15;
    } else if (newPlan === 'free') {
      updates.model_version = '1.5';
      updates.daily_generation_limit = 15;
      updates.daily_generations_used = 0;
    }

    updateUserMutation.mutate({ userId, updates });
  };

  const filteredUsers =
    selectedPlan === 'all'
      ? users
      : users.filter((u) => u.subscription_plan === selectedPlan);

  const stats = {
    total: users.length,
    free: users.filter(
      (u) => u.subscription_plan === 'free' || !u.subscription_plan
    ).length,
    trial: users.filter((u) => u.subscription_plan === 'trial').length,
    premium: users.filter((u) => u.subscription_plan === 'premium').length,
  };

  const planColors = {
    free: "bg-gray-100 text-gray-800 border-gray-300",
    trial: "bg-amber-100 text-amber-800 border-amber-300",
    premium: "bg-purple-100 text-purple-800 border-purple-300",
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/50">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-gray-400 text-lg">Manage users and subscriptions</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Users", count: stats.total, color: "text-blue-400", icon: Users },
            { label: "Free Users", count: stats.free, color: "text-gray-400", icon: () => <span className="font-bold">F</span> },
            { label: "Trial Users", count: stats.trial, color: "text-amber-400", icon: () => <span className="font-bold">T</span> },
            { label: "Premium Users", count: stats.premium, color: "text-purple-400", icon: Crown },
          ].map((stat, i) => (
            <div key={i} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-2">
                {typeof stat.icon === "function" ? (
                  <div className="w-8 h-8 flex items-center justify-center text-lg">{stat.icon()}</div>
                ) : (
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                )}
                <span className="text-gray-400">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold text-white">{stat.count}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">User Management</h2>
            <Select value={selectedPlan} onValueChange={setSelectedPlan}>
              <SelectTrigger className="w-48 bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Filter by plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="trial">Trial</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* User Table */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-white/10 hover:bg-white/5">
                <TableHead className="text-gray-400">User</TableHead>
                <TableHead className="text-gray-400">Email</TableHead>
                <TableHead className="text-gray-400">Plan</TableHead>
                <TableHead className="text-gray-400">Model</TableHead>
                <TableHead className="text-gray-400">Generations</TableHead>
                <TableHead className="text-gray-400">Expires</TableHead>
                <TableHead className="text-gray-400">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-400 py-8">
                    Loading users...
                  </TableCell>
                </TableRow>
              ) : filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-400 py-8">
                    No users found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => {
                  const expiryDate =
                    user.subscription_plan === "trial"
                      ? user.trial_end_date
                      : user.subscription_plan === "premium"
                        ? user.premium_end_date
                        : null;

                  return (
                    <TableRow key={user.id} className="border-b border-white/5 hover:bg-white/5">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                            <span className="text-white font-bold">
                              {user.full_name?.[0]?.toUpperCase() || '?'}
                            </span>
                          </div>
                          <span className="text-white font-medium">
                            {user.full_name || "Unknown"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300">{user.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${planColors[user.subscription_plan || "free"]} border`}>
                          {(user.subscription_plan || "free").toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-purple-400 font-semibold">
                          {user.model_version || "1.5"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-gray-300">
                          {user.daily_generations_used || 0} /{" "}
                          {user.daily_generation_limit || 15}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-gray-300">
                          {expiryDate
                            ? format(new Date(expiryDate), "dd MMM yyyy")
                            : "-"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Select
                          onValueChange={(val) => handleChangePlan(user.id, val)}
                          defaultValue={user.subscription_plan || "free"}
                        >
                          <SelectTrigger className="w-32 bg-white/5 border-white/10 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="free">Free</SelectItem>
                            <SelectItem value="trial">Trial</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
