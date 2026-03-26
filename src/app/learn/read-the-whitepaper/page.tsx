import { Metadata } from "next";
import { Lightning, CurrencyBtc, Sun, ChartPolar, Lightbulb, MapTrifold } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Sunaryum Whitepaper",
  description: "A New Way to Generate, Distribute and Use Energy",
};

export default function WhitepaperPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-graybg">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 lg:w-80 bg-white md:sticky top-20 h-auto md:h-[calc(100vh-80px)] overflow-y-auto border-r border-black/5 p-6 md:p-8 flex flex-col gap-6 font-urbanist z-10 shrink-0 shadow-sm">
        <h3 className="text-xl font-bold text-dark uppercase tracking-widest border-b border-black/10 pb-4 mb-2 text-center">Whitepaper</h3>
        <nav className="flex flex-col gap-2 text-light font-medium">
          {[
            { id: "new-way", icon: Lightning, text: "A New Way" },
            { id: "bitcoin", icon: CurrencyBtc, text: "Bitcoin Overview" },
            { id: "sunaryum", icon: Sun, text: "Sunaryum" },
            { id: "tokenomics", icon: ChartPolar, text: "Tokenomics" },
            { id: "usecases", icon: Lightbulb, text: "Use Cases" },
            { id: "roadmap", icon: MapTrifold, text: "Roadmap" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-center gap-4 hover:bg-primary/10 hover:text-primary transition-all rounded-xl py-3 px-4"
              >
                <div className="w-8 h-8 rounded-full bg-graybg group-hover:bg-white flex items-center justify-center transition-colors">
                  <Icon weight="fill" className="text-dark group-hover:text-primary transition-colors text-xl" />
                </div>
                <span className="text-lg tracking-wide">{item.text}</span>
              </a>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-12 lg:p-20 font-urbanist max-w-5xl prose prose-lg prose-headings:font-bold prose-headings:text-dark prose-p:text-light prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl pb-32 bg-white shadow-sm mx-auto my-6 md:my-10 rounded-3xl">

        {/* Section 01 */}
        <section id="new-way" className="scroll-mt-32 mb-24">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">01</span>
            <h2 className="m-0 text-dark">A New Way to Generate, Distribute and Use Energy</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-10 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            Revolutionizing the energy sector through blockchain technology and decentralized solutions
          </p>
          <p className="leading-relaxed">
            Bitcoin, created in 2009 by Satoshi Nakamoto, ushered in a new paradigm for financial transactions by enabling the exchange of value over the internet without the need for a central authority, thanks to distributed consensus and blockchain technology, which ensures transparency and immutability in each transaction. However, the exclusive focus on cryptocurrency transfers left open the opportunity to apply this same robustness to other types of assets — especially those with a direct impact on sustainable development.
          </p>
          <p className="leading-relaxed">
            Sunaryum emerges as this evolution, offering a decentralized energy tokenization infrastructure that converts clean generation units into auditable, tradable, and traceable digital tokens. By eliminating intermediaries and enabling peer-to-peer energy transactions, the platform democratizes access to the energy market, encourages distributed generation, reduces costs, and boosts electric mobility, promoting a more resilient, transparent, and sustainable economic model.
          </p>
        </section>

        <hr className="border-black/5 my-16" />

        {/* Section 02 */}
        <section id="bitcoin" className="scroll-mt-32 mb-24">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">02</span>
            <h2 className="m-0 text-dark">Introduction to Bitcoin</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-10 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            Understanding the foundations of decentralized digital currency
          </p>

          <h3 className="text-dark text-3xl font-black mt-12 mb-6 border-b-2 border-primary/20 pb-2">A Brief History</h3>
          <p className="leading-relaxed">
            From the early days of e-cash protocols in the 1980s, which guaranteed privacy but depended on an intermediary, to the proposals of b-money (1998) and "reusable proofs of work" (2005), the dream of a decentralized digital currency had been taking shape for decades. In 2009, Satoshi Nakamoto realized this vision with Bitcoin, by combining public-key cryptography and proof-of-work to create a distributed consensus that was secure and accessible to any participant willing to invest computing power. More recently, the emergence of proof-of-stake with Ethereum opened up new possibilities by linking voting weight to financial stakes, showing that the same principle of decentralization can be adapted to different objectives and levels of energy efficiency.
          </p>
          <p className="leading-relaxed">
            Sunaryum brings the blockchain revolution to the solar energy market by converting megawatt-hours of production into auditable and tradable digital tokens. This tokenization not only allows generators to directly monetize their surplus in peer-to-peer transactions, but also enables new financing models for solar projects, instant settlement of energy credits, and full traceability of transactions. By eliminating intermediaries and standardizing solar energy as a digital asset, Sunaryum creates a more flexible, transparent, and inclusive ecosystem where producers of all sizes and consumers share economic and environmental benefits.
          </p>

          <h3 className="text-dark text-3xl font-black mt-12 mb-6 border-b-2 border-primary/20 pb-2">How Bitcoin Handles Transactions</h3>
          <p className="leading-relaxed">
            Bitcoin ($BTC) tokens can only be created through mining, a process that rewards the miner with a fixed amount of coins for validating a block — a topic we'll cover later when explaining the Sunaryum mechanism. When a miner receives, for example, 400 BTC and decides to transfer 20 BTC to another wallet, he or she must spend the entire 400 BTC unspent transaction output (UTXO) and then include a 380 BTC "change" output back to himself or herself in the transaction. This is because each UTXO represents an indivisible batch of coins generated in a single mining operation, and the UTXO model dictates that only existing units of currency be spent — the logic of subtracting (20 BTC) and returning change (380 BTC) is all encoded in the transaction itself.
          </p>

          {/* Visual UTXO */}
          <div className="bg-darkbg text-white p-8 rounded-3xl my-10 font-mono text-sm leading-relaxed overflow-x-auto shadow-2xl">
            <div className="flex flex-col gap-6 min-w-[500px]">
              <div>
                <h3 className="text-white mt-0 mb-4 font-bold border-b border-white/20 pb-2 flex items-center gap-2"><i className="fas fa-level-down-alt text-green-400"></i> Incoming Transfers</h3>
                <ul className="list-none space-y-2 m-0 p-0 text-gray-300">
                  <li className="flex justify-between bg-white/5 p-2 rounded"><span className="text-blue-400">André → Me</span> <span className="font-bold text-green-400">0.1 SUN</span></li>
                  <li className="flex justify-between bg-white/5 p-2 rounded"><span className="text-blue-400">Marina → Me</span> <span className="font-bold text-green-400">0.3 SUN</span></li>
                  <li className="flex justify-between bg-white/5 p-2 rounded"><span className="text-blue-400">Luis → Me</span> <span className="font-bold text-green-400">0.6 SUN</span></li>
                  <li className="flex justify-between bg-white/5 p-2 rounded"><span className="text-blue-400">Mónica → Me</span> <span className="font-bold text-green-400">0.7 SUN</span></li>
                </ul>
              </div>
              <div>
                <h3 className="text-white mt-0 mb-4 font-bold border-b border-white/20 pb-2"><i className="fas fa-layer-group text-purple-400"></i> UTXOs to Transaction</h3>
                <p className="text-yellow-400 italic mb-4">Goal: I want to recharge my car with 0.5 SUN</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <h4 className="text-gray-400 m-0 uppercase text-xs tracking-wider mb-2">Input</h4>
                    <div className="bg-blue-500/20 text-blue-300 border border-blue-500/30 p-3 rounded text-center">
                      <span className="font-bold">0.6 SUN</span> from Luis
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <h4 className="text-gray-400 m-0 uppercase text-xs tracking-wider mb-2">Outputs</h4>
                    <div className="flex flex-col gap-2">
                      <div className="bg-red-500/20 text-red-300 border border-red-500/30 p-3 rounded text-center">
                        <span className="font-bold">0.5 SUN</span> burn (charger)
                      </div>
                      <div className="bg-green-500/20 text-green-300 border border-green-500/30 p-3 rounded text-center">
                        <span className="font-bold">0.1 SUN</span> change back to me
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="leading-relaxed">
            Sunaryum adopts an analogous mechanism to tokenize solar energy: each producer receives, with each block, UTXOs proportional to the volume of kWh injected into the network, and these UTXOs can be freely traded between users. This technology, made possible by the combination of public key cryptography, digital signatures and data structures based on Merkle trees, differs from the traditional bank account model — in which there is an aggregated balance and transactions directly change this total — by working with discrete and immutable units of value (coins or kilowatt-hours). In this way, the innovation of UTXOs allows for greater scalability, complete auditing of each unit of value and native resistance to fraud, since each transaction carries all the information necessary to validate the existence, ownership and conservation of value.
          </p>

          <h3 className="text-dark text-3xl font-black mt-12 mb-6 border-b-2 border-primary/20 pb-2">How Blockchain Technology Works</h3>
          <p className="leading-relaxed">
            Blockchain technology is a decentralized digital ledger structure that allows information to be stored in a secure, transparent, and immutable manner. Unlike centralized systems, where a single server controls data, blockchain operates on a distributed network of computers (nodes), where each participant has a complete copy of the blockchain. Information is not stored in isolation, but rather grouped into blocks that are validated through consensus algorithms such as Proof of Work (PoW) or Proof of Stake (PoS). Once validated, these blocks are chained chronologically, creating a continuous sequence that is resistant to change.
          </p><br></br>
          <p className="leading-relaxed">
            Each block contains three main elements: the transaction data (e.g. token transfers, contracts, or energy measurements), the hash of the current block, and the hash of the previous block. A hash is a one-way cryptographic function (such as SHA-256) that generates a unique identifier from the data contained in the block. Any minor change to the information results in a completely different hash — a phenomenon known as the avalanche effect. This ensures that if someone tries to tamper with a transaction, the change will be immediately detectable because it will invalidate all subsequent blocks in the chain.
          </p><br></br>
          <p className="leading-relaxed">
            Blockchain security and integrity rely heavily on cryptographic hash functions, which follow strict criteria: they must be deterministic, fast to compute, collision-resistant (no two different inputs can produce the same hash), irreversible (no one can deduce the original data from the hash), and highly sensitive to changes in the data. These functions make blockchain ideal for applications that require traceability and trust, such as financial systems, digital certificates, logistics tracking, and, in the case of Sunaryum, the tokenization of real-world solar energy.
          </p><br></br>
          <p className="leading-relaxed">
            Another pillar of blockchain is the consensus mechanism, which is responsible for ensuring that all nodes in the network agree on the current state of the ledger. In public blockchains, this prevents malicious actors from controlling or manipulating data. Decentralization eliminates the need for trusted intermediaries, promoting participant autonomy and strengthening transparency. Thus, blockchain establishes a new paradigm for distributed systems, allowing digital assets — such as cryptocurrencies or energy representations — to circulate with trust, auditability, and security in real time.
          </p>
        </section>

        <hr className="border-black/5 my-16" />

        {/* Section 03 - Sunaryum */}
        <section id="sunaryum" className="scroll-mt-32 mb-24">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">03</span>
            <h2 className="m-0 text-dark">Sunaryum</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-10 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            The future of decentralized energy solutions
          </p>

          <h2 className="text-dark text-4xl font-black mb-6 mt-12 border-b-2 border-primary/20 pb-4">Why Sunaryum?</h2>
          <h3 className="text-dark text-2xl font-bold mb-4">Current Issues</h3>
          <p className="leading-relaxed">
            Currently, the energy produced by the population in On-grid systems is centralized and controlled by large distributors, regulating who can generate, sell or buy energy. The On-grid system works based on its connection to the transmission grid; the energy generated that is not consumed in the home is automatically injected into the electrical grid. This energy is transformed into credits that can be used to reduce future consumption. If they are not used within a certain period of time, these credits expire and remain with the concessionaire. The user who participates in this network is remunerated with credits that have limits on their use, and cannot be openly exchanged with anyone, with sales limited to the same CPF/CNPJ (In Brasil, SSN for US), within the same concession area. In addition, the compensation does not consider the real value of the energy in the market, and these credits do not grant the user full ownership of the energy generated, functioning more as a conditional and temporary right to reduce consumption, subject to the rules and limitations imposed by the distributor, which restricts the autonomy and effective economic value of the producer.
          </p><br></br>
          <p className="leading-relaxed">
            Another structural problem is the continued dependence on fossil fuels in the global electricity grid, which remains the main contributor to greenhouse gas emissions and, consequently, the acceleration of the climate crisis. Despite advances in renewable energy, the energy transition is occurring slowly and unevenly, largely due to centralized and inflexible models. Current structures keep generation concentrated in large plants, many of which are based on coal, natural gas and oil, which not only worsens environmental impacts but also reinforces an economic logic dependent on volatile markets and unstable geopolitics associated with fossil fuels.
          </p><br></br>
          <p className="leading-relaxed">
            Furthermore, there is a clear lack of decentralized renewable generation infrastructure, especially solar energy, which is abundant but underutilized in much of the world. The adoption of photovoltaic systems still faces economic, regulatory, and logistical barriers, both for residential consumers and businesses. The lack of effective incentives, combined with the absence of models that allow for the efficient monetization of the energy generated, discourages investment in solar panels and distributed microgeneration. This scenario not only limits the expansion of clean energy, but also keeps entire populations and regions dependent on a polluting, centralized matrix that is vulnerable to external shocks. Unless there is a structural change, the world will continue to move towards an unsustainable model, incapable of meeting the growing demand for clean, affordable, and resilient energy.
          </p><br></br>
          <p className="leading-relaxed">
            These limitations also have a direct impact on emerging sectors, such as electric mobility. The mass adoption of electric vehicles is hindered not only by costs, but mainly by the lack of distributed, accessible and decentralized energy infrastructure. The lack of a robust charging network, combined with an inflexible energy model, discourages both consumers and companies from investing in fleet electrification and sustainable transport.
          </p><br></br>
          <p className="leading-relaxed">
            Therefore, the current model not only restricts the autonomy of energy producers, but also prevents significant progress in decarbonizing transport, democratizing energy and building a more efficient, sustainable and accessible energy economy.
          </p>

          <h3 className="text-dark text-2xl font-bold mt-12 mb-4">The Proposed Solution</h3>
          <p className="leading-relaxed">
            Given the challenges presented above, it is urgent to adopt a solution capable of encouraging the decentralized and sustainable generation of electricity, offering fair, transparent and efficient compensation for the surplus produced, especially by photovoltaic plants. In this scenario, the Sunaryum protocol emerges, a blockchain specialized in the tokenization of real energy, where each token represents a certified, traceable and validated unit of energy generated.
          </p><br></br>
          <p className="leading-relaxed">
            Unlike centralized solutions, Sunaryum uses its own blockchain infrastructure, allowing the value generated by energy production to be converted directly into a digital asset, without the need for intermediaries. This not only ensures security and auditability, but also eliminates unnecessary operational costs and creates a truly decentralized environment. The Sunaryum token is fundamental to the network's economy, acting as a unit of value, medium of exchange, store of value, and reward mechanism for producers, validators, and ecosystem participants. It is an indispensable tool for ensuring economic fluidity within a digital energy network, something that would be unfeasible to build using traditional financial structures.
          </p><br></br>
          <p className="leading-relaxed">
            The main objective of the Sunaryum protocol is to expand the production of clean energy, allowing any person, company or entity to operate their own "On-grid" micro-node, transforming energy into digital value in a fair and transparent way. Our goal is to provide a public, lightweight, scalable and high-performance blockchain, capable of operating and being maintained even by simple devices. Through this model, we seek to foster a sustainable ecosystem, where the generation of clean energy promotes the mass adoption of electric vehicles, autonomous systems and energy-smart cities. In addition, the Sunaryum token transcends the role of reward, and can be used for payments, access to services, decentralized governance and participation in new markets based on the digital energy economy.
          </p>

          <h3 className="text-dark text-3xl font-black mt-12 mb-6 border-b-2 border-primary/20 pb-2">Sunaryum Wallet</h3>
          <p className="leading-relaxed">
            The Sunaryum Wallet is the core component that allows users to interact with the blockchain in a secure, private, and fully decentralized manner. Based on the ECDSA algorithm on the SECP256k1 elliptic curve — the same algorithm used by networks like Bitcoin — it is responsible for generating, storing, and operating cryptographic key pairs that represent the user's digital identity on the network. This identity is purely mathematical: possession of the private key grants full control over the assets and actions associated with the corresponding public key.
          </p><br></br>
          <p className="leading-relaxed">
            It all starts with the seed phrase, a sequence of 12 common words that acts as the cryptographic root of the wallet. These words are selected from a standardized list of 2048 terms defined by the BIP-39 specification. They are used because they make it easier to remember, write down, and recover the wallet, and are much more reliable for the user than dealing directly with long hexadecimal numbers. From this sequence, a private key is derived deterministically, allowing the user to restore their wallet on any device, as long as it has the same 12 words. This private key, a 256-bit number, should never be shared, as it allows any message or operation to be digitally signed. From it, the public key is derived — which can be freely exposed and shared — and, optionally, an encrypted address to facilitate its use on the network.
          </p><br></br>
          <p className="leading-relaxed">
            Internally, the wallet operates with two main elements: the Signing Key (sk), which represents the private key used to digitally sign data, and the Verifying Key (vk), which is the public key used to validate these signatures. Both are treated in hexadecimal format to facilitate their storage and transport, and can be integrated into files, QR codes or front-end systems. These keys are created with ecdsa.SigningKey.generate(curve=SECP256k1) for new users, or by reconstruction from an existing key derived from the seed.
          </p><br></br>
          <p className="leading-relaxed">
            The security of the Sunaryum Wallet is entirely in the user's control. There are no central servers storing sensitive information: the wallet logic can be executed locally, either in a browser extension or a standalone Python script, without relying on third parties. This eliminates single points of failure, ensures censorship resistance, and reinforces the principles of digital sovereignty. Whoever controls the seed, controls everything — and Sunaryum never accesses, stores, or brokers that control.
          </p>

          <h3 className="text-dark text-3xl font-black mt-12 mb-6 border-b-2 border-primary/20 pb-2">Token Mining</h3>
          <p className="leading-relaxed">
            Sunaryum coins are backed directly by the solar energy produced by the network's generators. Every day, at the end of the 24-hour cycle, each producer sends a report to the nearest Sunaryum Full-Node containing the physical amount of kilowatt-hours (kWh) generated and their wallet address. This data is then entered into the mempool and propagated to all nodes in the network, ensuring transparency and resilience.
          </p><br></br>
          <p className="leading-relaxed">
            During the creation of a new block, the consensus mechanism processes these measurements and calculates the total number of tokens to mint, with a fixed ratio between kWh and SUN. A transaction is then automatically generated crediting the balance to the producer's wallet, and the network's set of UTXOs is updated to reflect these new outputs.
          </p><br></br>
          <p className="leading-relaxed p-6 bg-primary/10 border-l-4 border-primary rounded-r-xl italic font-medium text-dark">
            Thus, Sunaryum coin generation does not rely on competitive hash power-based mining, but rather on actual clean energy production, aligning economic incentives with positive environmental impact.
          </p>

          <h3 className="text-dark text-3xl font-black mt-16 mb-4 border-b border-black/10 pb-4">Technical Architecture of the Sunaryum Blockchain</h3>

          <h4 className="text-dark text-2xl font-bold mb-4 mt-8">Block Structure</h4>
          <div className="bg-darkbg p-6 rounded-xl font-mono text-sm shadow-xl text-gray-300 max-w-lg mb-10 overflow-x-auto">
            <div className="text-blue-400">"index"</div>
            <div className="text-blue-400">"timestamp"</div>
            <div className="text-blue-400">"previous_hash"</div>
            <div className="text-blue-400">"proposer"</div>
            <div className="text-blue-400 mt-2">"transactions" [</div>
            <div className="pl-6 border-l-2 border-white/10 ml-2 mt-2">
              {"{"}
              <div className="pl-4 text-purple-300">"id"</div>
              <div className="pl-4 mt-2">
                <span className="text-purple-300">"input"</span> [
                <div className="pl-4 text-green-300">"address"</div>
                <div className="pl-4 text-green-300">"amount"</div>
                ]
              </div>
              <div className="pl-4 mt-2">
                <span className="text-purple-300">"output"</span> [
                <div className="pl-4 text-green-300">"address"</div>
                <div className="pl-4 text-green-300">"amount"</div>
                ]
              </div>
              <div className="pl-4 text-purple-300 mt-2">"timestamp"</div>
              <div className="pl-4 text-purple-300">"node_reward": <span className="text-yellow-400">boolean</span></div>
              {"}"}
            </div>
            <div className="text-blue-400 mt-2">]</div>
            <div className="text-blue-400 mt-2">"hash"</div>
          </div>

          <h4 className="text-dark text-2xl font-bold mb-6 mt-12">Node Types</h4>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="bg-graybg border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center">
                  <i className="fas fa-server text-3xl text-primary"></i>
                </div>
                <h5 className="text-2xl font-bold m-0 text-dark">Full Node</h5>
              </div>
              <p className="text-light mb-6">The network's complete node that plays a central role in blockchain operation and security.</p>
              <ul className="list-disc pl-5 space-y-3 m-0 text-dark font-medium">
                <li><span className="text-light font-normal text-base">Receiving production data:</span> Collects energy blocks</li>
                <li><span className="text-light font-normal text-base">Managing transactions:</span> Validates and propagates transfers</li>
                <li><span className="text-light font-normal text-base">Participating in elections:</span> Joins VRF cryptographic draws</li>
                <li><span className="text-light font-normal text-base">Assembling blocks:</span> Creates new blocks after validation</li>
              </ul>
              <div className="mt-8 bg-red-50 text-red-900 p-4 rounded-xl flex gap-3 text-sm items-center">
                <i className="fas fa-exclamation-circle text-red-500 text-xl"></i>
                Requires machines with ample storage, stable connectivity, and 24/7 operation
              </div>
            </div>
            <div className="bg-graybg border border-black/10 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center">
                  <i className="fas fa-solar-panel text-3xl text-primary"></i>
                </div>
                <h5 className="text-2xl font-bold m-0 text-dark">Production Node</h5>
              </div>
              <p className="text-light mb-6">Typically a microcomputer or embedded device connected directly to solar panels.</p>
              <ul className="list-disc pl-5 space-y-3 m-0 text-dark font-medium">
                <li><span className="text-light font-normal text-base">Measuring energy production:</span> Records generation in real-time</li>
                <li><span className="text-light font-normal text-base">Assembling production blocks:</span> Organizes data with timestamps</li>
                <li><span className="text-light font-normal text-base">Sending data to Full Nodes:</span> Transmits local blocks</li>
                <li><span className="text-light font-normal text-base">Digitally signing data:</span> Ensures authenticity</li>
              </ul>
              <div className="mt-8 bg-green-50 text-green-900 p-4 rounded-xl flex gap-3 text-sm items-center">
                <i className="fas fa-users text-green-500 text-xl"></i>
                Operable by anyone with solar panels, promoting true decentralization
              </div>
            </div>
          </div>

          <h4 className="text-dark text-2xl font-bold mb-4 mt-12">Incentives for Running Nodes</h4>
          <p className="leading-relaxed">The active participation of nodes is essential for decentralized, reliable and secure network operation. A reward system encourages node maintenance.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-l-4 border-purple-500 bg-purple-50 p-6 rounded-r-xl">
              <h5 className="flex items-center gap-3 text-xl font-bold text-dark"><i className="fas fa-coins text-purple-500"></i> Full Node Rewards</h5>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-gray-700">
                <li>Receive 5% of total tokens generated in daily blocks</li>
                <li>Rewards divided equally among participating Full Nodes</li>
                <li>Accumulates if reward &lt; 0.001 token to avoid network spam</li>
              </ul>
            </div>
            <div className="border-l-4 border-primary bg-primary/10 p-6 rounded-r-xl">
              <h5 className="flex items-center gap-3 text-xl font-bold text-dark"><i className="fas fa-bolt text-primary"></i> Production Node Rewards</h5>
              <ul className="list-disc pl-5 space-y-2 mt-4 text-gray-700">
                <li>Direct rewards based on solar energy generated</li>
                <li>1 token per 100 kWh produced</li>
                <li>5% automatically allocated to Full Nodes algorithmically</li>
              </ul>
              <div className="bg-white p-4 rounded-lg mt-4 shadow-sm border border-black/5 text-sm">
                <strong className="block mb-2 text-dark">Example: 200 kWh = 2 tokens minted</strong>
                <div className="flex justify-between border-b pb-2 mb-2 text-light"><span>Full Node Allocation (5%)</span> <span className="font-bold text-primary">0.1 SUN</span></div>
                <div className="flex justify-between text-light"><span>Producer Output (95%)</span> <span className="font-bold text-green-600">1.9 SUN</span></div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-black/5 my-16" />

        {/* Section 04 - Tokenomics */}
        <section id="tokenomics" className="scroll-mt-32 mb-24">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">04</span>
            <h2 className="m-0 text-dark">Tokenomics</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-10 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            Economic model and token distribution
          </p>
          <p className="leading-relaxed mb-10">
            The Sunaryum ($SUN) token economy is designed with sustainability, programmed scarcity, and direct alignment with clean energy production in mind. Each token represents a unit of value derived from actual solar power generation, allowing the network's economics to accurately reflect the energy capacity of its participants.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-darkbg text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div>
                <h5 className="text-2xl font-bold flex items-center gap-3 m-0"><i className="fas fa-seedling text-green-400"></i> Initial Distribution</h5>
                <p className="text-gray-400 my-6">The initial token issuance at the genesis block allocates 10,000 SUN to early contributors, internal testing, and the community.</p>
              </div>
              <div className="space-y-4">
                {[
                  { l: "Season 1 Airdrop", p: "30%", c: "bg-primary" },
                  { l: "Season 2 Airdrop", p: "20%", c: "bg-[#00c8ff]" },
                  { l: "Season 3 Airdrop", p: "10%", c: "bg-[#8a2be2]" },
                  { l: "Development Team", p: "25%", c: "bg-[#20b2aa]" },
                  { l: "Partnerships & Marketing", p: "15%", c: "bg-[#ff6b6b]" },
                ].map((bar, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <div className="flex justify-between text-sm text-gray-300"><span>{bar.l}</span><span>{bar.p}</span></div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className={`${bar.c} h-full`} style={{ width: bar.p }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="border border-black/10 p-8 rounded-3xl bg-graybg">
                <h5 className="text-2xl font-bold text-dark flex items-center gap-3 m-0"><i className="fas fa-sync-alt text-blue-500"></i> Continuous Issuance</h5>
                <p className="text-light my-4">Tokens are issued daily based on actual solar energy production.</p>
                <ul className="list-disc pl-5 text-dark font-medium m-0 space-y-1">
                  <li>Energy producers send daily kWh data to Full Nodes</li>
                  <li>Fixed conversion rate: kWh → SUN</li>
                  <li>Tokens credited as UTXOs to producer's wallet</li>
                </ul>
              </div>

              <div className="border border-black/10 p-8 rounded-3xl bg-graybg">
                <h5 className="text-2xl font-bold text-dark flex items-center gap-3 m-0"><i className="fas fa-fire text-red-500"></i> Token Burn</h5>
                <p className="text-light my-4">Deflationary mechanism to balance the economy.</p>
                <ul className="list-disc pl-5 text-dark font-medium m-0 space-y-1">
                  <li>Tokens consumed in network services are burned</li>
                  <li>Applies to EV charging and energy consumption</li>
                  <li>Automatically reduces supply to avoid inflation</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-black/5 my-16" />

        {/* Section 05 - Use Cases */}
        <section id="usecases" className="scroll-mt-32 mb-24">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">05</span>
            <h2 className="m-0 text-dark">Use Cases</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-10 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            Practical applications of the Sunaryum ecosystem
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Homes with Solar", icon: "fa-home", text: "Families convert surplus energy into SUN for nighttime consumption, P2P exchange with neighbors, or financing efficiency services." },
              { title: "Condominiums", icon: "fa-building", text: "Enable transparent infrastructure cost division, incentives for shared panel installation, and internal governance." },
              { title: "Rural Producers", icon: "fa-tractor", text: "Farms convert solar/biogas into SUN for selling to cooperatives and purchasing agricultural inputs." },
              { title: "EV Charging", icon: "fa-charging-station", text: "Partner chargers accept SUN: Energy consumed is automatically burned, stimulating token utility and connecting mobility with clean energy." },
              { title: "Off-grid Microgrids", icon: "fa-plug", text: "Isolated regions achieve energy autonomy and surplus trade between microgrids to stimulate regional development." },
              { title: "P2P Smart Contracts", icon: "fa-exchange-alt", text: "Direct trading with automatic agreements (dynamic pricing), yielding secure, transparent long-term transactions." },
              { title: "Demand Response", icon: "fa-leaf", text: "Users reducing peak consumption receive SUN incentives, reducing grid overload and boosting efficient appliances." },
              { title: "Community Crowdfunding", icon: "fa-users", text: "SUN tokens represent participation in solar plants, providing financial return proportional to shared generation." },
              { title: "IoT Automation", icon: "fa-network-wired", text: "Home batteries charge automatically during surplus, and SMART systems adjust to dynamic token pricing directly." },
            ].map((uc, i) => (
              <div key={i} className="bg-white border border-black/5 shadow-sm rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 bg-graybg rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <i className={`fas ${uc.icon} text-xl text-dark group-hover:text-white transition-colors`}></i>
                </div>
                <h5 className="text-xl font-bold mb-3 text-dark">{uc.title}</h5>
                <p className="text-light text-[15px] leading-relaxed m-0">{uc.text}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-black/5 my-16" />

        {/* Section 06 - Roadmap */}
        <section id="roadmap" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl font-light text-primary/30">06</span>
            <h2 className="m-0 text-dark">Roadmap</h2>
          </div>
          <p className="text-xl italic text-gray-500 mb-12 pl-4 border-l-4 border-primary bg-primary/5 py-4 rounded-r-xl">
            Development timeline and future milestones
          </p>

          <div className="relative border-l-4 border-primary/20 ml-6 md:ml-10 space-y-14">
            {[
              {
                q: "Q2 2025",
                title: "Prototyping and Initial Validation",
                lines: ["Development of blockchain core and node architecture", "Design and first tests of Sunaryum wallet", "Creation of tokenomic model and airdrop planning", "Definition of energy reward metrics (KWh → SUN)", "Prototyping of energy producers' dashboard"]
              },
              {
                q: "Q3 2025",
                title: "Testnet and Community Engagement",
                lines: ["Launch of Sunaryum public testnet", "Start of S1 airdrop for early adopters", "Initial integration with charging stations", "Partnerships with solar cooperatives", "Validation of hourly generation via JSON"]
              },
              {
                q: "Q4 2025",
                title: "Expansion and Community Infrastructure",
                lines: ["Deployment of DAO for initial governance", "Launch of Sunaryum Explorer and Dashboard", "Stimulation of microgrids in rural areas", "Start of Sunaryum Labs program", "Tests with IoT and automation"]
              },
              {
                q: "Q1 2026",
                title: "Stability and Mainnet Preparation",
                lines: ["Network infrastructure improvements", "Protocol and security audit", "Completion of S2 and S3 airdrops", "Adjustments to daily reward system", "Completion of SUN ↔ local currency bridge"]
              },
              {
                q: "Q2 2026",
                title: "Official Mainnet Launch",
                lines: ["Sunaryum Mainnet 1.0 Launch", "Transition of testnet data and contracts", "Full integration with charging stations", "DAO expansion with open voting", "International adoption campaigns"]
              },
            ].map((rm, i) => (
              <div key={i} className="relative pl-10 md:pl-12 group">
                <div className="absolute w-6 h-6 bg-white border-4 border-primary rounded-full -left-[15px] top-1 group-hover:scale-125 transition-transform z-10"></div>
                <div className="inline-block bg-primary text-white text-sm font-bold uppercase tracking-widest py-1 px-3 rounded-md mb-2">{rm.q}</div>
                <h3 className="text-2xl font-bold text-dark mt-1 mb-4">{rm.title}</h3>
                <ul className="list-disc pl-5 text-light space-y-2 m-0 bg-graybg p-6 rounded-xl border border-black/5">
                  {rm.lines.map((l, j) => <li key={j}>{l}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
