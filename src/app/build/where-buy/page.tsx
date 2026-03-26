"use client";

import { useState } from "react";
import Link from "next/link";
import { Storefront, MapPin, Globe, ArrowRight, Circuitry, SealCheck } from "@phosphor-icons/react/dist/ssr";

// Mock Data for Distributors
const distributors = [
   {
      id: "br-sp",
      name: "Sunaryum Tech Brazil",
      region: "São Paulo, Brazil",
      type: "Official HQ",
      products: ["Full Node Rigs", "Micro Node ESP32", "Official CT Clamps"],
      stock: "In Stock",
      coordinates: { top: "65%", left: "32%" }, // Approximate positions on abstract map
   },
   {
      id: "us-ca",
      name: "Valley IoT Solutions",
      region: "California, USA",
      type: "Authorized Reseller",
      products: ["Micro Node Kits", "PZEM Multi-sensors"],
      stock: "Pre-order",
      coordinates: { top: "35%", left: "18%" },
   },
   {
      id: "eu-de",
      name: "EuroNodes GmbH",
      region: "Berlin, Germany",
      type: "Certified Partner",
      products: ["Full Node Rigs", "Smart Meters"],
      stock: "In Stock",
      coordinates: { top: "28%", left: "52%" },
   },
   {
      id: "ap-jp",
      name: "Pacific Energy Hardware",
      region: "Tokyo, Japan",
      type: "Authorized Reseller",
      products: ["Micro Node Kits"],
      stock: "Low Stock",
      coordinates: { top: "38%", left: "85%" },
   },
];

export default function WhereToBuyPage() {
   const [hoveredDistributor, setHoveredDistributor] = useState<string | null>(null);

   return (
      <div className="bg-darkbg text-white min-h-screen pt-32 pb-24">
         <div className="px-[5%]">
            <div className="max-w-7xl mx-auto">

               <div className="text-center mb-16 relative">

                  <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                     Where to Buy <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">Nodes</span>
                  </h1>
                  <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                     Locate certified distributors to purchase pre-flashed, plug-and-play Sunaryum Hardware and start tokenizing your energy today.
                  </p>
               </div>

               <div className="grid lg:grid-cols-3 gap-8 items-start h-[700px]">

                  {/* Left Column: Distributor List */}
                  <div className="lg:col-span-1 h-full flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                     {distributors.map((dist) => (
                        <div
                           key={dist.id}
                           onMouseEnter={() => setHoveredDistributor(dist.id)}
                           onMouseLeave={() => setHoveredDistributor(null)}
                           className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${hoveredDistributor === dist.id
                                 ? "bg-primary/10 border-primary"
                                 : "bg-[#0D0D12] border-white/5 hover:border-white/20"
                              }`}
                        >
                           <div className="flex justify-between items-start mb-4">
                              <h3 className="text-xl font-bold">{dist.name}</h3>
                              {dist.type === "Official HQ" && (
                                 <SealCheck weight="fill" className="text-primary text-2xl" />
                              )}
                           </div>

                           <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                              <Globe weight="fill" /> {dist.region}
                           </div>

                           <div className="flex flex-wrap gap-2 mb-6">
                              {dist.products.map(p => (
                                 <span key={p} className="text-xs bg-white/10 px-2 py-1 rounded-md text-gray-300">
                                    {p}
                                 </span>
                              ))}
                           </div>

                           <div className="flex justify-between items-center pt-4 border-t border-white/10">
                              <span className={`text-sm font-bold flex items-center gap-2 ${dist.stock === "In Stock" ? "text-green-500" :
                                    dist.stock === "Low Stock" ? "text-yellow-500" : "text-orange-500"
                                 }`}>
                                 <span className="w-2 h-2 rounded-full bg-current"></span>
                                 {dist.stock}
                              </span>

                              <button className="text-primary hover:text-white transition-colors flex items-center gap-1 group/btn">
                                 Shop <ArrowRight className="transition-transform group-hover/btn:translate-x-1" />
                              </button>
                           </div>
                        </div>
                     ))}

                     {/* Become a Partner CTA */}
                     <div className="p-6 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 mt-4 text-center border-dashed">
                        <Storefront weight="light" className="text-4xl mx-auto mb-3 text-gray-400" />
                        <h4 className="font-bold mb-2">Become a Partner</h4>
                        <p className="text-sm text-gray-400 mb-4">Want to distribute official Sunaryum hardware in your region?</p>
                        <Link href="/community/social" className="text-primary text-sm font-bold hover:underline">Apply Here</Link>
                     </div>
                  </div>

                  {/* Right Column: Abstract Interactive Map */}
                  <div className="lg:col-span-2 h-[500px] lg:h-full bg-[#08080c] rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center">

                     {/* Simulated Grid / Map Background */}
                     <div
                        className="absolute inset-0 opacity-20 pointer-events-none"
                        style={{
                           backgroundImage: 'radial-gradient(circle at center, #ff6b00 1px, transparent 1px)',
                           backgroundSize: '24px 24px'
                        }}
                     ></div>

                     {/* Soft glow in the center */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full"></div>

                     {/* Map Title / Legend */}
                     <div className="absolute top-6 left-6 flex items-center gap-3 bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5">
                        <MapPin weight="fill" className="text-primary" />
                        <span className="text-sm font-medium tracking-wide">Network Availability</span>
                     </div>

                     {/* Interactive Ping Nodes */}
                     {distributors.map((dist) => {
                        const isActive = hoveredDistributor === dist.id;
                        return (
                           <div
                              key={dist.id}
                              className="absolute w-6 h-6 -ml-3 -mt-3 flex items-center justify-center group/node cursor-pointer transition-all duration-500"
                              style={{ top: dist.coordinates.top, left: dist.coordinates.left }}
                              onMouseEnter={() => setHoveredDistributor(dist.id)}
                              onMouseLeave={() => setHoveredDistributor(null)}
                           >
                              {/* Ping Animation */}
                              <div className={`absolute w-full h-full rounded-full bg-primary transition-all duration-500 ${isActive ? "animate-ping opacity-100" : "opacity-40"
                                 }`}></div>

                              {/* Core Dot */}
                              <div className={`relative w-2 h-2 rounded-full transition-all duration-300 ${isActive ? "bg-white scale-150 shadow-[0_0_15px_#ff6b00]" : "bg-primary"
                                 }`}></div>

                              {/* Tooltip */}
                              <div className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-max bg-white text-dark px-3 py-1 pb-1.5 rounded-lg shadow-xl font-bold text-xs transition-all duration-300 pointer-events-none ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                                 }`}>
                                 {dist.name}
                                 {/* Little triangle pointer */}
                                 <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                              </div>
                           </div>
                        );
                     })}

                     {/* Connecting Lines (Decorative) */}
                     <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                        {/* Just drawing some abstract connection lines between nodes for aesthetic */}
                        <path d="M 32% 65% Q 25% 50% 18% 35%" stroke="#ff6b00" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                        <path d="M 32% 65% Q 42% 45% 52% 28%" stroke="#ff6b00" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                        <path d="M 52% 28% Q 70% 30% 85% 38%" stroke="#ff6b00" strokeWidth="1" fill="none" strokeDasharray="4 4" />
                     </svg>
                  </div>

               </div>
            </div>
         </div>

         <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 107, 0, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 107, 0, 0.6);
        }
      `}</style>
      </div>
   );
}
