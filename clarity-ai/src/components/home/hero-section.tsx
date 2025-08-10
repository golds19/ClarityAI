import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative mx-auto flex flex-col items-center justify-center z-0 py-16 sm:py-20 lg:pb-28 lg:px-12 max-w-7xl text-center"
    >
      {/* Badge */}
      <div
        className="relative p-[1px] overflow-hidden rounded-full bg-gradient-to-r from-rose-200 via-rose-500 to-rose-800 animate-gradient-x group"
      >
        <Badge
          variant="secondary"
          className="relative flex items-center px-6 py-2 text-base font-medium bg-white rounded-full group-hover:bg-gray-100 transition-colors duration-200"
        >
          <Sparkles className="w-10 h-10 mr-2 text-rose-600 animate-pulse" />
          <span className="text-rose-600">Powered by AI</span>
        </Badge>
      </div>

      {/* Title */}
      <h1 className="font-bold py-6 text-3xl sm:text-4xl lg:text-5xl">
        Transform PDFs into concise summaries
      </h1>

      {/* Subtitle */}
      <h2
        className="text-lg sm:text-xl lg:text-2xl lg:max-w-4xl text-gray-600"
      >
        Get a beautiful summary reel of the document in seconds.
      </h2>

      {/* Button */}
      <Button
        variant="link"
        className="mt-6 lg:mt-12 text-white text-base sm:text-lg lg:text-xl 
        rounded-full px-12 py-6 sm:py-7 lg:py-8 bg-linear-to-r from-slate-900
        to-rose-500 hover:from-rose-500 hover:to-slate-900 hover:no-underline font-bold
        shadow-lg transition-all duration-300"
      >
        <Link href="/#pricing" className="flex gap-2 items-center">
          <span>Try Clarity AI</span>
          <ArrowRight className="animate-pulse" />
        </Link>
      </Button>
    </section>
  );
}
