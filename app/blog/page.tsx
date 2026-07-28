"use client";

import { motion } from "framer-motion";
import { Search, Clock, ChevronRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "10 Science-Backed Ways to Boost Your Metabolism",
    category: "Nutrition",
    date: "Oct 12, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1000",
    author: "Sarah Jenkins"
  },
  {
    id: 2,
    title: "The Ultimate Guide to Muscle Hypertrophy",
    category: "Training",
    date: "Oct 08, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=1000",
    author: "Alex Sterling"
  },
  {
    id: 3,
    title: "Why Rest and Recovery is More Important Than Your Workout",
    category: "Recovery",
    date: "Oct 01, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000",
    author: "Marcus Chen"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold mb-4">
              Aura <span className="text-primary">Journal</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Insights, tips, and strategies for your fitness journey from our expert coaches.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="w-full md:w-80 bg-white/5 ring-1 ring-white/10 border-0 rounded-full py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-primary transition-colors"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl overflow-hidden group flex flex-col cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-sm text-gray-400">By <span className="text-white">{post.author}</span></span>
                  <span className="text-primary flex items-center text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    Read <ChevronRight className="w-4 h-4 ml-1" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
