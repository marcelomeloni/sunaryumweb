import { Metadata } from "next";
import { XLogo, InstagramLogo, DiscordLogo, TelegramLogo, GithubLogo, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Sunaryum: Social Media",
  description: "Join our thriving community of energy innovators and blockchain enthusiasts.",
};

const socialLinks = [
  {
    name: "X (Twitter)",
    icon: XLogo,
    description: "Follow us for real-time updates and announcements.",
    href: "#",
  },
  {
    name: "Instagram",
    icon: InstagramLogo,
    description: "Explore our visual journey and daily highlights.",
    href: "#",
  },
  {
    name: "Discord",
    icon: DiscordLogo,
    description: "Join our community for in-depth discussions and support.",
    href: "#",
  },
  {
    name: "Telegram",
    icon: TelegramLogo,
    description: "Connect with us for quick chats and news.",
    href: "#",
  },
  {
    name: "GitHub",
    icon: GithubLogo,
    description: "Contribute and explore our open-source projects.",
    href: "#",
  },
];

export default function SocialPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-primary bg-[url('/assets/gifs/sun.gif')] bg-cover bg-center bg-blend-overlay flex items-center justify-center min-h-[40vh] text-center px-4 py-20 relative before:absolute before:inset-0 before:bg-primary/90">
        <div className="relative z-10 text-white max-w-2xl px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-md">
            Sunaryum <br /> Community
          </h1>
          <p className="text-xl opacity-90">
            Join our thriving community of energy innovators, blockchain enthusiasts, and sustainability advocates.
          </p>
        </div>
      </section>

      {/* Social Links Section */}
      <section className="py-20 md:py-32 px-5 bg-graybg">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          <div className="lg:w-1/3 flex flex-col gap-4 sticky top-32 self-start">
            <h2 className="text-4xl font-bold text-dark">Social Channels</h2>
            <p className="text-light text-lg">
              Communication channels for the community, discussions, updates, and news. Let's connect!
            </p>
          </div>

          <div className="lg:w-2/3 flex flex-col gap-6">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
              <a
                href={social.href}
                target="_blank"
                key={social.name}
                className="group flex items-center bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-black/5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 cursor-pointer"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-graybg rounded-full flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-white shrink-0">
                  <Icon weight="fill" className="text-3xl md:text-4xl" />
                </div>
                
                <div className="ml-6 flex-grow">
                  <h3 className="text-2xl font-semibold text-dark mb-2 group-hover:text-primary transition-colors">
                    {social.name}
                  </h3>
                  <p className="text-light text-base md:text-lg">
                    {social.description}
                  </p>
                </div>
                
                <div className="ml-4 text-gray-300 group-hover:text-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0">
                  <ArrowUpRight weight="bold" className="text-2xl md:text-3xl" />
                </div>
              </a>
            )})}
          </div>
        </div>
      </section>
    </>
  );
}
