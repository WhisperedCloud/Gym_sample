import Hero from "@/sections/Hero";
import Programs from "@/sections/Programs";
import Trainers from "@/sections/Trainers";
import Testimonials from "@/sections/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Programs />
      <Trainers />
      <Testimonials />
    </main>
  );
}
