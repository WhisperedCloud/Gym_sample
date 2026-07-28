"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/mock";
import { Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCards } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-cards";

export default function Testimonials() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Quote className="w-16 h-16 text-primary/20 mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Don&apos;t just take <br />
              <span className="text-primary">our word for it</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Join thousands of members who have already transformed their lives and achieved their fitness goals with Aura.
            </p>
          </motion.div>
        </div>
        
        <div className="md:w-1/2 w-full max-w-sm mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Swiper
              effect={"cards"}
              grabCursor={true}
              modules={[EffectCards, Pagination, Autoplay]}
              className="w-full"
              autoplay={{ delay: 5000 }}
              pagination={{ clickable: true }}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="bg-dark-grey rounded-2xl p-8 border border-white/5 shadow-2xl">
                  <p className="text-xl text-white font-medium mb-8 leading-relaxed">
                    &quot;{testimonial.text}&quot;
                  </p>
                  <div>
                    <h4 className="text-primary font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
