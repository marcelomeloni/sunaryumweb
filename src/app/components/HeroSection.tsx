import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex items-center min-h-screen pt-32 px-[5%] overflow-hidden bg-white">
      {/* 3D Floating Element */}
      <div className="absolute top-[75%] right-0 md:right-[8%] -translate-y-1/2 w-full md:w-[40%] h-[300px] md:h-[70%] z-0 pointer-events-none animate-float opacity-30 md:opacity-90 mt-20 md:mt-10">
        <Image
          src="/assets/3d.png"
          alt="3D Floating element"
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </div>

      <div className="max-w-2xl relative z-10 md:pr-10">
        <h1 className="text-5xl md:text-7xl lg:text-[7.5vw] font-normal leading-tight mb-6 tracking-tight text-dark">
          Fix the Future
        </h1>
        <p className="text-xl md:text-2xl text-light max-w-xl mb-10 leading-relaxed font-light">
          Sunaryum protocol is the future of energy tokenization, incentivizing sustainable energy producers through solar panels.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/build/"
            className="group inline-flex items-center justify-center gap-3 font-semibold text-lg text-primary py-4 px-8 border-t-2 border-primary transition-all duration-300 hover:bg-primary hover:text-white hover:scale-105 hover:translate-x-2"
          >
            BUILD
            <i className="fas fa-arrow-right transition-transform group-hover:translate-x-1"></i>
          </Link>
          <Link
            href="/explorer/"
            className="group inline-flex items-center justify-center gap-3 font-semibold text-lg text-primary py-4 px-8 border-t-2 border-primary transition-all duration-300 hover:bg-primary hover:text-white hover:scale-105 hover:translate-x-2"
          >
            EXPLORE
            <i className="fas fa-compass transition-transform group-hover:rotate-45"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
