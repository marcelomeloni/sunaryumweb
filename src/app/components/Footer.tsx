import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-[#000] text-white pt-40 pb-10 overflow-hidden">
      {/* Background Image / GIF */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-20 pointer-events-none select-none z-0">
        <Image
          src="/assets/gifs/sun.gif"
          alt="Sunaryum Solar Background"
          fill
          className="object-cover md:object-contain object-right-top"
          unoptimized={true} // For GIFs to animate
        />
      </div>
    
      {/* Glassmorphism Container */}
      <div className="relative z-10 mx-auto w-11/12 max-w-6xl bg-white/5 backdrop-blur-xl border border-white/10 p-10 md:p-14 rounded-[32px] shadow-2xl transition-all hover:bg-white/10">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          
          {/* Text Left */}
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-semibold tracking-tight">A New Way to Generate</h2>
            <h2 className="text-3xl font-semibold text-primary drop-shadow-sm">Use and Distribute Energy</h2>
            
            {/* Social Icons */}
            <div className="flex gap-5 mt-8 text-2xl opacity-90">
              <Link href="https://x.com/sunaryum" target="_blank" className="hover:text-primary hover:scale-110 transition-all">
                <i className="fab fa-x-twitter"></i>
              </Link>
              <Link href="https://discord.com/invite/AZ2TtgAFHz" target="_blank" className="hover:text-primary hover:scale-110 transition-all">
                <i className="fab fa-discord"></i>
              </Link>
              <Link href="https://github.com/sunaryum" target="_blank" className="hover:text-primary hover:scale-110 transition-all">
                <i className="fab fa-github"></i>
              </Link>
              <Link href="https://sunaryum.xyz" target="_blank" className="hover:text-primary hover:scale-110 transition-all">
                <i className="fas fa-globe"></i>
              </Link>
            </div>
          </div>
    
          {/* Links Center */}
          <div className="grid grid-cols-2 gap-4 text-base font-medium opacity-80 md:pl-10">
            <div className="space-y-4">
              <Link href="#build" className="block hover:text-primary hover:translate-x-1 transition-all">Build</Link>
              <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Docs</Link>
              <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">GitHub</Link>
            </div>
            <div className="space-y-4">
              <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Glossary</Link>
              <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Blog</Link>
              <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Podcast</Link>
            </div>
          </div>
    
          {/* Links Right */}
          <div className="space-y-4 text-base font-medium opacity-80 md:pl-10">
            <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Brand</Link>
            <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Press</Link>
            <Link href="#" className="block hover:text-primary hover:translate-x-1 transition-all">Careers</Link>
            <Link href="#community" className="block hover:text-primary hover:translate-x-1 transition-all">Community</Link>
          </div>
        </div>
      </div>
    
      {/* Bottom Legal */}
      <div className="relative z-10 flex flex-col items-center justify-center text-sm mt-12 text-white/50 gap-3 font-medium">
        <div className="flex gap-4">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <span>•</span> 
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
        <div>© {new Date().getFullYear()} Sunaryum Network</div>
      </div>
    </footer>
  );
}
