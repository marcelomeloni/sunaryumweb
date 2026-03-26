import { Metadata } from "next";
import Link from "next/link";
import { LockKeyOpen, ChargingStation, Plug, Buildings, Coins } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
   title: "Sunaryum | How to Spend Tokens",
   description: "Discover the future utility of $SUN tokens across smart cities and EV charging stations.",
};

export default function HowToSpendTokensPage() {
   return (
      <>
         {/* Hero Section */}
         <section className="relative bg-darkbg text-white pt-32 pb-24 px-[5%] overflow-hidden flex flex-col items-center justify-center min-h-[40vh]">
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
                  How to spend <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">$SUN</span>
               </h1>
               <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto">
                  The currency of a sustainable, electrified, and decentralized future.
               </p>
            </div>
         </section>

         {/* Main Content Area */}
         <section className="py-24 px-[5%] bg-white -mt-12 relative z-20 rounded-t-[3rem] shadow-2xl">
            <div className="max-w-5xl mx-auto">

               {/* Status Alert */}
               <div className="bg-gradient-to-r from-orange-50 to-orange-100 border border-orange-200 rounded-3xl p-8 mb-16 shadow-inner relative overflow-hidden flex flex-col md:flex-row items-center gap-8 group">
                  <div className="absolute -right-4 -top-4 text-orange-200/50 opacity-10 group-hover:scale-125 transition-transform duration-700 pointer-events-none">
                     <LockKeyOpen weight="fill" className="text-[200px]" />
                  </div>

                  <div className="w-20 h-20 bg-orange-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg text-white">
                     <LockKeyOpen weight="fill" className="text-4xl" />
                  </div>

                  <div className="relative z-10">
                     <h3 className="text-3xl font-bold text-orange-900 mb-2">Patience, Pioneer!</h3>
                     <p className="text-orange-800 text-lg leading-relaxed font-medium">
                        At this current stage of the Sunaryum rollout (Testnet & Airdrop phase), <strong className="text-orange-950">direct spending functions are temporarily disabled</strong>.
                        We are actively building the infrastructure required for the Mainnet ecosystem. Hold onto your tokens — their utility will be massive.
                     </p>
                  </div>
               </div>

               <div className="text-center mb-16 px-4">
                  <h2 className="text-4xl font-bold text-dark mb-4">The Future of $SUN Utility</h2>
                  <p className="text-light text-lg max-w-2xl mx-auto">Once the ecosystem matures and Mainnet expands, your accumulated tokens will empower smart city infrastructure across multiple use-cases.</p>
               </div>

               <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                  {/* Future Case 1 */}
                  <div className="bg-graybg p-8 rounded-3xl border border-black/5 hover:border-primary/30 hover:shadow-lg transition-all">
                     <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                        <ChargingStation weight="fill" className="text-3xl text-primary" />
                     </div>
                     <h3 className="text-xl font-bold text-dark mb-3">City-Wide EV Charging</h3>
                     <p className="text-light leading-relaxed">
                        The primary utility goal: seamlessly pay for electric vehicle recharges at partner stations. You pull up to a connected Smart Charger, scan your wallet, and spend $SUN directly for the kWh transferred to your car.
                     </p>
                  </div>

                  {/* Future Case 2 */}
                  <div className="bg-graybg p-8 rounded-3xl border border-black/5 hover:border-primary/30 hover:shadow-lg transition-all">
                     <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                        <Plug weight="fill" className="text-3xl text-primary" />
                     </div>
                     <h3 className="text-xl font-bold text-dark mb-3">P2P Energy Trades</h3>
                     <p className="text-light leading-relaxed">
                        Don't own an EV? No problem. Spend your $SUN by transferring it via smart contracts to neighbors facing energy shortages, essentially selling your surplus energy output locally without central distributor taxes.
                     </p>
                  </div>

                  {/* Future Case 3 */}
                  <div className="bg-graybg p-8 rounded-3xl border border-black/5 hover:border-primary/30 hover:shadow-lg transition-all">
                     <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                        <Buildings weight="fill" className="text-3xl text-primary" />
                     </div>
                     <h3 className="text-xl font-bold text-dark mb-3">Condominium Infrastructure</h3>
                     <p className="text-light leading-relaxed">
                        In larger smart-city developments, use your $SUN tokens to pay association fees, finance shared solar infrastructure costs, or automate shared microgrid consumption balancing.
                     </p>
                  </div>

                  {/* Future Case 4 */}
                  <div className="bg-graybg p-8 rounded-3xl border border-black/5 hover:border-primary/30 hover:shadow-lg transition-all">
                     <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                        <Coins weight="fill" className="text-3xl text-primary" />
                     </div>
                     <h3 className="text-xl font-bold text-dark mb-3">Exchange Liquidity</h3>
                     <p className="text-light leading-relaxed">
                        When open markets integrate, you will be able to spend or exchange your tokens into Fiat (Real, Dollar) or other cryptocurrencies directly through centralized and decentralized exchanges.
                     </p>
                  </div>
               </div>

               <div className="mt-16 text-center">
                  <Link href="/learn/read-the-whitepaper#roadmap" className="inline-flex items-center gap-3 text-lg font-bold text-primary group">
                     Check the Roadmap for specific launch dates
                     <span className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <i className="fas fa-arrow-right"></i>
                     </span>
                  </Link>
               </div>
            </div>
         </section>
      </>
   );
}
