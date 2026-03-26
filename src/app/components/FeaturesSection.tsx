import Image from "next/image";

type FeatureRowProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
};

function FeatureRow({ title, description, imageSrc, imageAlt, reverse = false }: FeatureRowProps) {
  return (
    <div className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center justify-between max-w-[1440px] mx-auto py-16 px-6 md:px-12 lg:px-16 gap-10 lg:gap-16`}>
      <div className="flex flex-col justify-center w-full lg:w-1/2 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-dark tracking-tight leading-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-light leading-relaxed font-light">
          {description}
        </p>
      </div>
      <div className="w-full lg:w-1/2 h-[300px] md:h-[450px] relative rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
        />
        {/* Subtle inner shadow overlay for depth */}
        <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl pointer-events-none"></div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="ourapp" className="bg-graybg py-24 md:py-32 flex flex-col gap-10 md:gap-20">
      <FeatureRow
        title="Generate and earn"
        description="Turn your solar energy into $Sun tokens. Just generate clean power with your panels and feed it into the Sunaryum network — we reward your impact. Claim tokens $Sun by producing energy with solar panels and jogando ela pra rede de energia Sunaryum"
        imageSrc="/assets/solarpanel.jpg"
        imageAlt="Solar Panel 3D Element"
      />
      
      <FeatureRow
        title="Spend Your $Sun"
        description="Use your $Sun tokens to access real-world services, support eco-projects, or exchange them freely. Sunaryum makes your energy truly valuable."
        imageSrc="/assets/web3.jpg"
        imageAlt="Tech Illustration"
        reverse={true}
      />
      
      <FeatureRow
        title="Power Smart Cities"
        description="Sunaryum builds the backbone of a decentralized energy grid — where individuals, not corporations, lead the future of sustainable power."
        imageSrc="/assets/smartcities.jpg"
        imageAlt="Solar Tech illustration"
      />
    </section>
  );
}
