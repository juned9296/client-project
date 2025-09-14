"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function CTASection() {
  const router = useRouter();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-12 text-center border border-slate-700">
          <div className="inline-block bg-orange-500/20 text-orange-500 px-4 py-2 rounded-full text-sm font-medium mb-6">
            CTA
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-balance mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto text-balance mb-8">
            Empower your business with cutting-edge AI technology that
            transforms raw data into actionable insights.
          </p>
          <Button
            onClick={() => router.push("/contact")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg"
          >
            <span className="mr-2">→</span>
            Book a Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
