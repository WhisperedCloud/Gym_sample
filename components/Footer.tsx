"use client";

import Link from "next/link";
import { Dumbbell, Camera, MessageCircle, Globe, Video, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-grey border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Dumbbell className="text-primary w-8 h-8" />
              <span className="text-2xl font-bold tracking-wider text-white">
                AURA<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium fitness experience designed for those who demand the best. Elevate your training with our world-class facilities and expert trainers.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-primary transition-colors"><Camera className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><MessageCircle className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Video className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-primary transition-colors">Programs</Link></li>
              <li><Link href="/trainers" className="hover:text-primary transition-colors">Our Trainers</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Membership</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-semibold text-lg">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Elite Avenue, Fitness District<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@aurafitness.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="text-white font-semibold text-lg">Newsletter</h3>
            <p className="text-gray-400 text-sm">Subscribe to get the latest fitness tips and exclusive offers.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-background ring-1 ring-white/10 border-0 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:ring-primary transition-colors"
              />
              <button className="bg-primary text-black font-semibold rounded-lg px-4 py-3 hover:bg-white transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aura Fitness. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
