"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pricing } from "@/data/mock";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h1>
          <p className="text-gray-400 text-lg mb-10">
            No hidden fees. Choose the plan that fits your goals and join the elite.
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={cn("font-medium transition-colors", !isYearly ? "text-white" : "text-gray-500")}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-16 h-8 rounded-full bg-white/10 flex items-center p-1 cursor-pointer transition-colors hover:bg-white/20"
            >
              <motion.div 
                className="w-6 h-6 bg-primary rounded-full shadow-md"
                animate={{ x: isYearly ? 32 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={cn("font-medium transition-colors flex items-center gap-2", isYearly ? "text-white" : "text-gray-500")}>
              Yearly <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricing.map((plan, index) => (
            <motion.div
              key={plan.tier}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8 border flex flex-col h-full",
                plan.highlighted 
                  ? "bg-linear-to-b from-[#111] to-[#050505] border-primary/50 shadow-[0_0_30px_rgba(0,255,0,0.1)] transform md:-translate-y-4" 
                  : "glass border-white/10"
              )}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black font-bold text-xs uppercase tracking-widest py-1 px-4 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">{plan.tier}</h3>
                <div className="flex justify-center items-end gap-1">
                  <span className="text-5xl font-black">${isYearly ? plan.priceYearly : plan.priceMonthly}</span>
                  <span className="text-gray-500 mb-1">/mo</span>
                </div>
                {isYearly && (
                  <p className="text-sm text-primary mt-2 text-center">Billed annually at ${plan.priceYearly * 12}</p>
                )}
              </div>

              <div className="flex-1">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                variant={plan.highlighted ? "primary" : "outline"} 
                className="w-full mt-auto"
              >
                Choose {plan.tier}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
