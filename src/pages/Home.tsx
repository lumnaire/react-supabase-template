// Home.tsx — the landing page ("/"). It just stacks sections together.
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}
