import { Metadata } from "next";

export const metadata: Metadata = {
   title: "Sunaryum | Run a Full Node",
   description: "Join the Sunaryum network by running a Full Node. Validate transactions, assemble energy blocks, and earn rewards.",
};

export default function RunFullNodePage() {
   return (
      <>
         {/* Hero Section */}
         <section className="relative bg-darkbg text-white pt-32 pb-24 px-[5%] overflow-hidden flex items-center justify-center min-h-[50vh]">
            <div className="absolute inset-0 z-0">
               <img
                  src="/assets/gifs/sun.gif"
                  alt="Background"
                  className="w-full h-full object-cover opacity-20 mix-blend-screen"
               />
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-darkbg"></div>
            </div>

            <div className="relative z-10 text-center max-w-4xl mx-auto">

               <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-lg">
                  Run a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff8c42]">Full Node</span>
               </h1>
               <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                  Become the backbone of the decentralized energy network. Validate transactions, assemble blocks, and secure the Sunaryum blockchain.
               </p>

               <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                  <a href="#requirements" className="bg-primary hover:bg-[#e05b00] text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                     <i className="fas fa-list-check"></i> Check Requirements
                  </a>
                  <a href="#install" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2">
                     <i className="fas fa-terminal"></i> Installation Guide
                  </a>
               </div>
            </div>
         </section>

         {/* Benefits Section */}
         <section className="py-24 px-[5%] bg-white -mt-8 relative z-20 rounded-t-[3rem] shadow-2xl">
            <div className="max-w-6xl mx-auto">
               <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-dark mb-4">Why run a Full Node?</h2>
                  <p className="text-light text-lg">Power the decentralized ecosystem by dedicating your resources to the network.</p>
               </div>

               <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  <div className="p-8 rounded-3xl bg-graybg border border-black/5 hover:-translate-y-2 transition-transform duration-300">
                     <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                        <i className="fas fa-shield-alt text-3xl text-blue-500"></i>
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-3">Secure the Network</h3>
                     <p className="text-light leading-relaxed">Participate in VRF elections, validate P2P transactions, and prevent fraudulent energy blocks.</p>
                  </div>

                  <div className="p-8 rounded-3xl bg-graybg border border-black/5 hover:-translate-y-2 transition-transform duration-300">
                     <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6">
                        <i className="fas fa-globe text-3xl text-green-500"></i>
                     </div>
                     <h3 className="text-2xl font-bold text-dark mb-3">Decentralize Power</h3>
                     <p className="text-light leading-relaxed">Ensure censorship resistance and help democratize access to cleanly mobilized energy grids.</p>
                  </div>
               </div>
            </div>
         </section>

         {/* Requirements */}
         <section id="requirements" className="py-24 px-[5%] bg-graybg">
            <div className="max-w-5xl mx-auto">
               <h2 className="text-4xl font-bold text-dark mb-12 flex items-center gap-4"><i className="fas fa-memory text-primary"></i> Hardware Requirements</h2>

               <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 relative overflow-hidden">
                     <div className="absolute top-0 right-0 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Minimum</div>
                     <h3 className="text-xl font-bold text-dark mb-6">Minimum Specs</h3>
                     <ul className="space-y-4">
                        <li className="flex gap-4 items-start"><i className="fas fa-microchip text-light mt-1"></i> <div><strong className="block text-dark">CPU</strong> <span className="text-light">4 Cores (e.g., Intel i3 / AMD Ryzen 3)</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-sd-card text-light mt-1"></i> <div><strong className="block text-dark">RAM</strong> <span className="text-light">8 GB DDR4</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-hdd text-light mt-1"></i> <div><strong className="block text-dark">Storage</strong> <span className="text-light">500 GB SSD (NVMe recommended)</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-network-wired text-light mt-1"></i> <div><strong className="block text-dark">Network</strong> <span className="text-light">50 Mbps stable connection (No data caps)</span></div></li>
                     </ul>
                  </div>

                  <div className="bg-darkbg text-white p-8 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden">
                     <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Recommended</div>
                     <h3 className="text-xl font-bold mb-6">Recommended Specs</h3>
                     <ul className="space-y-4">
                        <li className="flex gap-4 items-start"><i className="fas fa-microchip text-primary mt-1"></i> <div><strong className="block">CPU</strong> <span className="text-gray-300">8 Cores (e.g., Intel i7 / AMD Ryzen 7)</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-sd-card text-primary mt-1"></i> <div><strong className="block">RAM</strong> <span className="text-gray-300">16 GB or 32 GB DDR4/DDR5</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-hdd text-primary mt-1"></i> <div><strong className="block">Storage</strong> <span className="text-gray-300">2 TB NVMe SSD (For future-proofing blockchain state)</span></div></li>
                        <li className="flex gap-4 items-start"><i className="fas fa-network-wired text-primary mt-1"></i> <div><strong className="block">Network</strong> <span className="text-gray-300">1 Gbps Fiber connection</span></div></li>
                     </ul>
                  </div>
               </div>
            </div>
         </section>

         {/* Terminal / Installation Section */}
         <section id="install" className="py-24 px-[5%] bg-white">
            <div className="max-w-4xl mx-auto">
               <h2 className="text-4xl font-bold text-dark mb-4 text-center">Installation Guide</h2>
               <p className="text-light text-center mb-12">Set up your Sunaryum Full Node in minutes using our automated CLI tools. Supported on Ubuntu 20.04+ and Debian 11+.</p>

               <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl font-mono text-sm leading-relaxed mb-8">
                  {/* Terminal Header */}
                  <div className="bg-[#2d2d2d] px-4 py-3 flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                     <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                     <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                     <span className="ml-4 text-gray-400 text-xs font-semibold">user@sunaryum-node:~</span>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-6 text-gray-300 overflow-x-auto">
                     <div className="flex flex-col gap-4">
                        <div>
                           <span className="text-gray-500 italic block mb-1"># 1. Update your system</span>
                           <span className="text-green-400">user@sunaryum-node:~$</span> sudo apt update && sudo apt upgrade -y
                        </div>

                        <div>
                           <span className="text-gray-500 italic block mb-1"># 2. Download the installation script</span>
                           <span className="text-green-400">user@sunaryum-node:~$</span> curl -sL https://raw.githubusercontent.com/sunaryum/node-cli/main/install.sh -o install.sh
                        </div>

                        <div>
                           <span className="text-gray-500 italic block mb-1"># 3. Run the installer</span>
                           <span className="text-green-400">user@sunaryum-node:~$</span> bash install.sh --fullnode
                        </div>

                        <div className="text-blue-400 pt-2 pb-2">
                           [Sunaryum Installer] Checking dependencies... OK<br />
                           [Sunaryum Installer] Installing Sunaryum Core daemon... OK<br />
                           [Sunaryum Installer] Generating node identity... OK<br />
                           [Sunaryum Installer] Starting systemd service: <span className="text-yellow-400">sunaryumd.service</span><br />
                           [Sunaryum Installer] <span className="text-green-400 font-bold">Node installed successfully!</span>
                        </div>

                        <div>
                           <span className="text-gray-500 italic block mb-1"># 4. Check synchronization logs</span>
                           <span className="text-green-400">user@sunaryum-node:~$</span> sunaryum-cli node status
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-xl">
                  <h4 className="font-bold text-dark text-lg mb-2"><i className="fas fa-info-circle text-primary"></i> Need Help?</h4>
                  <p className="text-light">
                     If you encounter any issues during the installation, please consult our <a href="#" className="font-bold text-primary hover:underline">Official Documentation</a> or join the #node-operators channel on our <a href="/community/social" className="font-bold text-primary hover:underline">Discord</a>.
                  </p>
               </div>
            </div>
         </section>
      </>
   );
}
