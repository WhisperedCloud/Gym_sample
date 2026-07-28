"use client";

import { motion } from "framer-motion";
import { trainers } from "@/data/mock";
import { Camera, MessageCircle, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Trainers() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Meet Our <span className="text-primary">Elite Trainers</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Train with industry professionals dedicated to pushing your limits and helping you achieve greatness.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -15 }}
              className="relative group rounded-2xl overflow-hidden"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-primary font-medium text-sm mb-1">{trainer.role}</p>
                    <h3 className="text-2xl font-bold text-white mb-2">{trainer.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-white text-sm ml-1">{trainer.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <a href={trainer.socials.ig} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary transition-colors">
                      <Camera className="w-5 h-5" />
                    </a>
                    <a href={trainer.socials.x} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-primary transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/trainers">
            <Button variant="outline" size="lg">View All Trainers</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
