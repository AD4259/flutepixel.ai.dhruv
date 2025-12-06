import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, X, Smartphone, ArrowLeft } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { motion } from "framer-motion";

export default function PaymentModal({ plan, onClose, onConfirm, isProcessing }) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("gpay");

  const gpayQRCodes = {
    trial: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68ecf9d181d9d94787ecfe8b/83d86f301_WhatsAppImage2025-10-13at184933_cebebe96.jpg",
    premium: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68ecf9d181d9d94787ecfe8b/23ef6869a_WhatsAppImage2025-10-13at184942_58e65305.jpg"
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm({ cardNumber, expiry, cvv, name });
  };

  const handleGPayConfirm = () => {
    onConfirm({ method: "gpay" });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm my-4 backdrop-blur-xl bg-slate-950 border border-white/10 rounded-xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className={`p-4 bg-gradient-to-r ${plan.gradient}`}>
          <div className="flex items-center justify-between text-white">
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex-1 text-center">
              <h2 className="text-lg font-bold">Complete Payment</h2>
              <p className="text-white/80 text-xs mt-0.5">{plan.name} Plan</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-lg transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="p-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10 mb-4">
            <span className="text-gray-400 text-sm">Amount to pay</span>
            <span className="text-xl font-bold text-white">{plan.price}</span>
          </div>

          {/* Tabs */}
          <Tabs value={paymentMethod} onValueChange={setPaymentMethod} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg p-0.5 mb-4">
              <TabsTrigger
                value="gpay"
                className="rounded-md text-xs data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
              >
                <Smartphone className="w-3 h-3 mr-1" /> Google Pay
              </TabsTrigger>
              <TabsTrigger
                value="card"
                className="rounded-md text-xs data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
              >
                <CreditCard className="w-3 h-3 mr-1" /> Card
              </TabsTrigger>
            </TabsList>

            {/* Google Pay Tab */}
            <TabsContent value="gpay" className="space-y-4">
              <div className="text-center">
                <div className="inline-block p-2 rounded-lg bg-white mb-3">
                  <img
                    src={plan.id === 'trial' ? gpayQRCodes.trial : gpayQRCodes.premium}
                    alt="Google Pay QR Code"
                    className="w-48 h-48 object-contain"
                  />
                </div>
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-3 mb-4 text-left">
                  <h3 className="text-white font-semibold text-sm mb-2">Scan & Pay</h3>
                  <ol className="text-gray-400 text-xs space-y-1.5">
                    <li>1. Open Google Pay app</li>
                    <li>2. Scan QR code</li>
                    <li>3. Pay {plan.price}</li>
                    <li>4. Click "I've Paid" below</li>
                  </ol>
                </div>
                <Button
                  onClick={handleGPayConfirm}
                  disabled={isProcessing}
                  className={`w-full py-2.5 text-sm rounded-lg font-semibold bg-gradient-to-r ${plan.gradient} text-white hover:shadow-lg transition-all`}
                >
                  {isProcessing ? 'Processing...' : "I've Paid - Activate"}
                </Button>
              </div>
            </TabsContent>

            {/* Card Tab */}
            <TabsContent value="card">
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <Label htmlFor="name" className="text-white text-xs mb-1.5 block">Cardholder Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="bg-white/5 border-white/10 text-white text-sm h-9"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="card" className="text-white text-xs mb-1.5 block">Card Number</Label>
                  <div className="relative">
                    <Input
                      id="card"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="bg-white/5 border-white/10 text-white text-sm pl-8 h-9"
                      required
                    />
                    <CreditCard className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="expiry" className="text-white text-xs mb-1.5 block">Expiry</Label>
                    <Input
                      id="expiry"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="bg-white/5 border-white/10 text-white text-sm h-9"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-white text-xs mb-1.5 block">CVV</Label>
                    <Input
                      id="cvv"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="123"
                      maxLength={3}
                      type="password"
                      className="bg-white/5 border-white/10 text-white text-sm h-9"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="flex-1 border-white/20 bg-white/5 text-white hover:bg-white/10 text-sm h-9"
                    disabled={isProcessing}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className={`flex-1 bg-gradient-to-r ${plan.gradient} text-white hover:shadow-lg transition-all text-sm h-9`}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : `Pay ${plan.price}`}
                  </Button>
                </div>
              </form>
            </TabsContent>
          </Tabs>

          <p className="text-center text-[10px] text-gray-500 mt-4">
            Secure payment powered by Google Pay, Razorpay & Stripe
          </p>
        </div>
      </motion.div>
    </div>
  );
}
