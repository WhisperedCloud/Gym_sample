"use client";

import { motion } from "framer-motion";
import { programs } from "@/data/mock";
import { Flame, Clock, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ProgramsPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            Our <span className="text-primary">Programs</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Discover the perfect workout routine designed to challenge your limits and deliver results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden group flex flex-col"
            >
              <div className="relative h-64 overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors z-10" />
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{program.title}</h3>
                <p className="text-gray-400 text-sm mb-8 flex-1">{program.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span>{program.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300 col-span-2">
                    <Flame className="w-4 h-4 text-primary" />
                    <span>{program.calories} Calories</span>
                  </div>
                </div>
                
                <Link href={`/programs/${program.id}`} className="mt-auto">
                  <button className="w-full py-3 border border-white/10 rounded-lg font-semibold hover:bg-primary hover:text-black hover:border-primary transition-all">
                    Learn More
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
