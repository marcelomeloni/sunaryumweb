import { Metadata } from "next";
import Link from "next/link";
import { Lightning, Drop, ChartLineUp, AppWindow } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
   title: "Sunaryum | How to Get Tokens",
   description: "Learn the different ways to acquire $SUN tokens: generation, staking and trading.",
};

export default function HowToGetTokensPage() {
   return (
      <>
         {/* Hero Section */}
         <section className="relative bg-darkbg text-white pt-32 pb-24 px-[5%] overflow-hidden flex flex-col items-center justify-center min-h-[50vh]">
            <div className="absolute inset-0 z-0">
               <img
                  src="/assets/gifs/sun.gif"
                  alt="Background"
                  className="w-full h-full object-cover opacity-10 mix-blend-screen"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-darkbg via-transparent to-darkbg"></div>
            </div>

            <div className="relative z-10 text-center max-w-4xl mx-auto">

               <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                  How to get <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">$SUN</span>
               </h1>
               <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto mb-12">
                  Whether you're an energy producer, a network validator, or a crypto enthusiast, there are multiple avenues to join the Sunaryum ecosystem.
               </p>
            </div>
         </section>

         {/* Main Methods Grid */}
         <section className="py-24 px-[5%] bg-white -mt-12 relative z-20 rounded-t-[3rem] shadow-2xl">
            <div className="max-w-6xl mx-auto">
               <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-dark mb-4">Choose Your Path</h2>
                  <p className="text-light text-lg">Direct generation or open market trading? Find the method that suits your profile.</p>
               </div>

               <div className="grid md:grid-cols-2 gap-8">
                  {/* Method 1: Generation */}
                  <div className="group relative bg-graybg p-8 rounded-3xl border border-black/5 hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black/5">
                        <Lightning weight="fill" className="text-3xl text-primary" />
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-4">Generate Energy (Micro Node)</h3>
                     <p className="text-light leading-relaxed mb-6">
                        The most direct way to get $SUN is by producing clean energy. Install a Sunaryum Micro Node on your solar panels and bind it to your wallet. For every block of validated kWh you produce, new SUN tokens are minted and deposited directly into your account.
                     </p>
                     <Link href="/learn/what-is-sunaryum" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                        Learn about Proof of Energy <i className="fas fa-arrow-right"></i>
                     </Link>
                  </div>

                  {/* Method 2: Airdrops */}
                  <div className="group relative bg-graybg p-8 rounded-3xl border border-black/5 hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black/5">
                        <Drop weight="fill" className="text-3xl text-purple-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-4">Participate in Airdrops</h3>
                     <p className="text-light leading-relaxed mb-6">
                        During our early adoption phases (Seasons 1 to 3), up to 60% of the initial supply is distributed to active community members. Join our Discord, participate in our testnet, and engage with our social channels to become eligible for upcoming token distributions.
                     </p>
                     <Link href="/community/social" className="inline-flex items-center gap-2 text-purple-500 font-bold hover:gap-3 transition-all">
                        Join the Community <i className="fas fa-arrow-right"></i>
                     </Link>
                  </div>

                  {/* Method 3: Trading */}
                  <div className="group relative bg-graybg p-8 rounded-3xl border border-black/5 hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black/5">
                        <ChartLineUp weight="fill" className="text-3xl text-blue-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-4">Buy on Exchanges</h3>
                     <p className="text-light leading-relaxed mb-6">
                        Once Mainnet is fully operational, $SUN tokens will be listed on major Decentralized Exchanges (DEXs) and Centralized Exchanges (CEXs). You can purchase tokens using standard cryptocurrencies or fiat pairs to participate in the energy network.
                     </p>
                     <span className="inline-flex items-center gap-2 text-blue-500/50 font-bold cursor-not-allowed">
                        Listing soon <i className="fas fa-clock"></i>
                     </span>
                  </div>

                  {/* Method 4: Services */}
                  <div className="group relative bg-graybg p-8 rounded-3xl border border-black/5 hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                     <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-black/5">
                        <AppWindow weight="fill" className="text-3xl text-green-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-4">Provide Network Services</h3>
                     <p className="text-light leading-relaxed mb-6">
                        Developers and businesses can earn $SUN by integrating Sunaryum's protocol into their applications. Whether you're building smart contracts for EV charging stations or creating a dashboard for local energy cooperatives, providing value to the network yields rewards.
                     </p>
                     <Link href="/learn/read-the-whitepaper" className="inline-flex items-center gap-2 text-green-500 font-bold hover:gap-3 transition-all">
                        Read the docs <i className="fas fa-arrow-right"></i>
                     </Link>
                  </div>
               </div>
            </div>
         </section>

         {/* Bottom Call to Action */}
         <section className="bg-darkbg text-white py-20 px-[5%] text-center border-t border-white/5">
            <h2 className="text-3xl font-bold mb-6">Ready to start earning?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">Set up your Sunaryum Wallet today and prepare to connect your first node to the network.</p>
            <button className="bg-primary hover:bg-[#e05b00] text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg">
               Download Wallet
            </button>
         </section>
      </>
   );
}
