import { Metadata } from "next";
import Link from "next/link";
import { Cpu, WifiHigh, Lightning, CodeSimple, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
   title: "Sunaryum | Run a Micro Node",
   description: "Tokenize your energy production directly from solar panels using ESP32 microcontrollers.",
};

export default function RunMicroNodePage() {
   return (
      <div className="bg-darkbg text-white min-h-screen pt-32 pb-24">
         <div className="px-[5%]">
            <div className="max-w-6xl mx-auto">

               <div className="text-center mb-20 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full z-0 opacity-50 pointer-events-none"></div>

                  <div className="relative z-10">

                     <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        Run a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">Micro Node</span>
                     </h1>
                     <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
                        Transform your solar panel into a blockchain asset. Use low-cost IoT devices like the <strong className="font-semibold text-white">ESP32</strong> to securely measure and tokenize your energy production in real-time.
                     </p>
                  </div>
               </div>

               <div className="grid lg:grid-cols-12 gap-12 items-start">

                  <div className="lg:col-span-4 space-y-6">
                     <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                        <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Hardware Requirements</h3>

                        <ul className="space-y-6">
                           <li className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 text-primary mt-1">
                                 <Cpu weight="fill" className="text-xl" />
                              </div>
                              <div>
                                 <strong className="block text-lg mb-1">Microcontroller</strong>
                                 <span className="text-gray-400 text-sm">ESP32 (Wi-Fi + BLE), ESP8266, or Raspberry Pi Pico W.</span>
                              </div>
                           </li>

                           <li className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0 text-green-500 mt-1">
                                 <Lightning weight="fill" className="text-xl" />
                              </div>
                              <div>
                                 <strong className="block text-lg mb-1">Energy Meter</strong>
                                 <span className="text-gray-400 text-sm">PZEM-004T module or a non-invasive CT Clamp (Current Transformer).</span>
                              </div>
                           </li>

                           <li className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 text-blue-500 mt-1">
                                 <WifiHigh weight="fill" className="text-xl" />
                              </div>
                              <div>
                                 <strong className="block text-lg mb-1">Connectivity</strong>
                                 <span className="text-gray-400 text-sm">A stable 2.4GHz Wi-Fi network to broadcast payloads to the Mempool.</span>
                              </div>
                           </li>
                        </ul>
                     </div>

                     <div className="bg-gradient-to-br from-primary/20 to-orange-500/5 text-center p-8 border border-primary/20 rounded-3xl">
                        <h4 className="font-bold text-xl mb-3">Pre-flashed Hardware</h4>
                        <p className="text-gray-300 text-sm mb-6">Don't want to build it yourself? Soon you will find plug-and-play official Sunaryum Smart Meters in the store.</p>
                        <span className="text-primary/50 text-sm font-bold uppercase tracking-widest">Coming Soon</span>
                     </div>
                  </div>

                  <div className="lg:col-span-8">
                     <div className="bg-[#0D0D12] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
                        <div className="bg-[#1A1A24] px-6 py-4 flex items-center justify-between border-b border-white/5">
                           <div className="flex gap-2">
                              <div className="w-3 h-3 rounded-full bg-red-500"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                              <div className="w-3 h-3 rounded-full bg-green-500"></div>
                           </div>
                           <div className="text-gray-400 font-mono text-sm flex items-center gap-2">
                              <CodeSimple weight="bold" /> main.cpp
                           </div>
                        </div>

                        <div className="p-6 md:p-8 overflow-x-auto text-sm font-mono leading-relaxed">
                           <pre className="text-gray-300">
                              <span className="text-pink-500">#include</span> <span className="text-green-400">&lt;WiFi.h&gt;</span>{"\n"}
                              <span className="text-pink-500">#include</span> <span className="text-green-400">"SunaryumWallet.h"</span>{"\n"}
                              <span className="text-pink-500">#include</span> <span className="text-green-400">"EnergyMeter.h"</span>{"\n\n"}
                              <span className="text-gray-500">// Your Sunaryum Wallet Seed (DO NOT HARDCODE IN PRODUCTION)</span>{"\n"}
                              <span className="text-blue-400">const char*</span> SEED = <span className="text-green-400">"your twelve word seed phrase here..."</span>;{"\n\n"}
                              EnergyMeter meter;{"\n"}
                              SunaryumWallet wallet;{"\n\n"}
                              <span className="text-blue-400">void</span> <span className="text-yellow-200">setup</span>() &#123;{"\n"}
                                <span className="text-blue-400">Serial</span>.<span className="text-yellow-200">begin</span>(<span className="text-orange-300">115200</span>);{"\n"}
                                WiFi.<span className="text-yellow-200">begin</span>(<span className="text-green-400">"SSID"</span>, <span className="text-green-400">"PASSWORD"</span>);{"\n\n"}
                                <span className="text-gray-500">// Initialize cryptographic wallet via SECP256k1</span>{"\n"}
                                wallet.<span className="text-yellow-200">recoverFromSeed</span>(SEED);{"\n"}
                                meter.<span className="text-yellow-200">init</span>(RX_PIN, TX_PIN);{"\n"}
                              &#125;{"\n\n"}
                              <span className="text-blue-400">void</span> <span className="text-yellow-200">loop</span>() &#123;{"\n"}
                                <span className="text-blue-400">float</span> kWh = meter.<span className="text-yellow-200">getDailyProduction</span>();{"\n\n"}
                                <span className="text-pink-500">if</span> (isEndOfDayCycle()) &#123;{"\n"}
                                  <span className="text-gray-500">// 1. Construct the payload</span>{"\n"}
                                  String payload = buildPayload(kWh, wallet.<span className="text-yellow-200">getAddress</span>());{"\n\n"}
                                  <span className="text-gray-500">// 2. Digitally sign the generation data (ECDSA)</span>{"\n"}
                                  String signature = wallet.<span className="text-yellow-200">signMessage</span>(payload);{"\n\n"}
                                  <span className="text-gray-500">// 3. Broadcast to Sunaryum network (RPC / Mempool)</span>{"\n"}
                                  broadcastToNetwork(payload, signature);{"\n"}
                                &#125;{"\n"}
                                <span className="text-yellow-200">delay</span>(<span className="text-orange-300">10000</span>);{"\n"}
                              &#125;
                           </pre>
                        </div>
                     </div>

                     <div className="grid sm:grid-cols-2 gap-6 mt-8">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4">
                           <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                              <ShieldCheck weight="fill" className="text-xl text-orange-500" />
                           </div>
                           <div>
                              <h4 className="font-bold text-lg mb-2">Cryptographically Secure</h4>
                              <p className="text-gray-400 text-sm">The ESP32 processes the ECDSA SECP256k1 hashing locally. Private keys never leave the hardware.</p>
                           </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-start gap-4">
                           <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                              <Lightning weight="fill" className="text-xl text-blue-500" />
                           </div>
                           <div>
                              <h4 className="font-bold text-lg mb-2">Direct Tokenization</h4>
                              <p className="text-gray-400 text-sm">The network verifies the signature and MWh sent, directly minting SUN UTXOs to your assigned wallet address.</p>
                           </div>
                        </div>
                     </div>

                  </div>
               </div>

            </div>
         </div>
      </div>
   );
}
