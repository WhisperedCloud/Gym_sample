"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function AboutPage() {
  const stats = [
    { label: "Active Members", value: 5000, suffix: "+" },
    { label: "Expert Trainers", value: 50, suffix: "+" },
    { label: "Years of Experience", value: 15, suffix: "+" },
    { label: "Fitness Programs", value: 20, suffix: "+" },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Redefining <span className="text-primary">Fitness</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Since 2010, Aura has been at the forefront of the fitness revolution, combining premium facilities with world-class expertise to help you achieve your ultimate potential.
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#111111] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
                {stat.suffix}
              </div>
              <div className="text-gray-400 font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square rounded-2xl overflow-hidden glass"
          >
            <img 
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=1000" 
              alt="Gym Interior"
              className="w-full h-full object-cover opacity-80"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our <span className="text-primary">Story</span></h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Aura started with a simple vision: to create a space where fitness meets luxury. We believed that a premium environment, combined with expert guidance, could elevate the training experience for everyone.
              </p>
              <p>
                Over the years, we&apos;ve built a community of dedicated individuals who push each other to be better. Our state-of-the-art facilities are designed not just for working out, but for comprehensive wellness and recovery.
              </p>
              <p>
                Today, Aura stands as a beacon of excellence in the fitness industry, constantly innovating and adapting to bring you the very best in health and fitness.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
