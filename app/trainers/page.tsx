"use client";

import { motion } from "framer-motion";
import { trainers } from "@/data/mock";
import { Camera, MessageCircle, Star } from "lucide-react";

export default function TrainersPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">
            Our <span className="text-primary">Trainers</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Meet the elite professionals dedicated to guiding your fitness journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -15 }}
              className="relative group rounded-2xl overflow-hidden glass"
            >
              <div className="aspect-3/4 overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent z-10" />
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
                    <div className="flex items-center gap-1 text-yellow-400 mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-white text-sm ml-1">{trainer.rating}</span>
                    </div>
                    <p className="text-gray-300 text-xs uppercase tracking-wider">{trainer.specialty} • {trainer.experience}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <a href={trainer.socials.ig} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                      <Camera className="w-5 h-5" />
                    </a>
                    <a href={trainer.socials.x} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
