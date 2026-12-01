import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Search, TrainFront } from "lucide-react";
import heroImage from "@/assets/Golden Hour High-Speed Railway.png";

/**
 * Hero — full-width background image shared with the transparent navbar.
 * The navbar sits 72px tall above the page, so the section pulls up by
 * that amount to sit behind it as one continuous banner.
 */
const Hero = () => {
  return (
    <section className="relative -mt-[72px] flex min-h-[660px] items-center overflow-hidden bg-[#101C2C] text-white md:min-h-[620px]">
      {/* Existing hero image */}
      <Image
        src={heroImage}
        alt="High-speed train travelling at golden hour"
        fill
        priority
        className="object-cover object-[68%_center] md:object-center"
      />

      {/* Dark gradient overlays keep the text readable on every screen */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C] via-[#101C2C]/80 to-[#101C2C]/20 md:via-[#101C2C]/55 md:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/80 via-transparent to-[#101C2C]/50 md:to-transparent" />

      {/* Hero content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-[120px] pb-20 sm:px-8 md:pt-[100px] md:pb-24">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B477]/60 bg-[#101C2C]/50 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F3DDB4] backdrop-blur-sm sm:text-sm">
            <TrainFront className="size-4 text-[#D6B477]" />
            Your Journey Starts Here
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]">
            Travel Smarter.
            <br />
            Journey <span className="text-[#D6B477]">Better.</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
            Book your train tickets easily, quickly and securely with our modern
            railway ticket booking system.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/trains"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D6B477] px-6 py-3 text-sm font-semibold text-[#101C2C] transition-colors hover:bg-[#E6C68F]"
            >
              <Search className="size-4" />
              Search Trains
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="#routes"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MapPin className="size-4" />
              Explore Routes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
