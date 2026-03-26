import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    name: "Kwedo",
    logo: "/assets/orange_simbol.png", // Temporarily using Sunaryum symbol until kwedo.png is uploaded
    description: "Inovando e impulsionando a visão tecnológica do futuro descentralizado.",
    link: "#"
  },
  {
    name: "Tamanduá",
    logo: "/assets/orange_simbol.png", // Temporarily using Sunaryum symbol until tamandua.png is uploaded
    description: "Parceiro estratégico na estruturação e escalabilidade do ecossistema sustentável.",
    link: "#"
  }
];

export default function PartnersCarousel() {
  return (
    <section id="partners" className="bg-darkbg py-20 relative overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl lg:text-[56px] text-white font-semibold mb-4">
          Our <span className="text-primary">Partners</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto px-4">
          We collaborate with the best to build the future of energy tokenization.
        </p>
      </div>

      <div className="relative w-full max-w-full mx-auto overflow-hidden group">
        <div className="flex gap-10 py-5 w-max animate-scroll group-hover:[animation-play-state:paused] pointer-events-auto">
          {/* Duplicate arrays for smooth infinite scrolling */}
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex flex-col w-[300px] md:w-[450px] p-6 text-white transition-transform duration-300 hover:-translate-y-2 group/card"
            >
              <div className="relative w-full h-[180px] md:h-[270px] mb-6 rounded-2xl overflow-hidden bg-gradient-to-tr from-primary to-[#ff6b00]">
                {partner.logo ? (
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain p-8 transition-transform duration-700 group-hover/card:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white">
                    <span className="text-3xl font-bold">{partner.name}</span>
                  </div>
                )}
                {/* Overlay gradient for modern UI look */}
                <div className="absolute inset-0 bg-black/5 group-hover/card:bg-black/0 transition-colors duration-300 pointer-events-none" />
              </div>
              
              <h3 className="text-2xl md:text-[28px] font-semibold mb-3">
                {partner.name}
              </h3>
              
              <p className="text-gray-300 text-base leading-relaxed flex-grow">
                {partner.description}
              </p>
              
              <Link
                href={partner.link}
                className="mt-6 text-primary text-lg font-medium inline-flex items-center gap-2 transition-colors hover:text-white group/link"
              >
                Explore 
                <i className="fa-solid fa-arrow-up-right-from-square text-sm transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"></i>
              </Link>
            </div>
          ))}
        </div>
      </div>
      
      <h3 className="text-center mt-12 text-3xl md:text-[32px] text-primary font-medium tracking-wide">
        behind the Sunaryum
      </h3>
    </section>
  );
}
