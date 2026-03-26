"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function WhatIsSunaryum() {
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          const dir = el.dataset.dir; // "left" or "right"

          if (entry.isIntersecting) {
            // Entrando na tela: move para o centro e fica visível
            el.classList.add("opacity-100", "translate-x-0");
            el.classList.remove("opacity-0");
            if (dir === "left") el.classList.remove("-translate-x-[50px]");
            if (dir === "right") el.classList.remove("translate-x-[50px]");
          } else {
            // Saindo da tela: volta para o lado original e some
            el.classList.remove("opacity-100", "translate-x-0");
            el.classList.add("opacity-0");
            if (dir === "left") el.classList.add("-translate-x-[50px]");
            if (dir === "right") el.classList.add("translate-x-[50px]");
          }
        });
      },
      { 
        root: null,
        rootMargin: "0px 0px -20% 0px", // Mesma margem do código JS original
        threshold: 0 
      }
    );

    lineRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-darkbg text-white pt-32 pb-20 px-[5%] min-h-[50vh] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-[#ff6b00]"></div>
        <div className="text-center z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-light mb-12 tracking-tight">
            What is<br />
            <span className="font-semibold text-primary">Sunaryum?</span>
          </h1>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md">
            <p className="text-sm font-semibold text-primary tracking-widest uppercase mb-6">Table of Contents</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center text-lg text-gray-300">
              <a href="#whatis" className="hover:text-white transition-colors">What is Sunaryum?</a>
              <span className="hidden md:inline">•</span>
              <a href="#why" className="hover:text-white transition-colors">Why Sunaryum?</a>
              <span className="hidden md:inline">•</span>
              <a href="#how-it-work" className="hover:text-white transition-colors">How it Works</a>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Text section */}
      <section id="whatis" className="py-24 md:py-32 px-[5%] bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col gap-4 text-3xl md:text-5xl font-light tracking-tight text-dark relative px-4">
          {[
            { text: "Sunaryum is the open", dir: "left" },
            { text: "blockchain for clean energy", dir: "right" },
            { text: "driving electric mobility adoption", dir: "left" },
            { text: "incentivizing every kilowatt-hour", dir: "right" },
            { text: "for global decarbonization", dir: "left" },
          ].map((line, idx) => (
            <span
              key={idx}
              data-dir={line.dir}
              ref={(el) => {
                lineRefs.current[idx] = el;
              }}
              className={`transform transition-all duration-1000 opacity-0 ${
                line.dir === "left" ? "-translate-x-[50px] text-left" : "translate-x-[50px] text-right font-medium text-primary"
              }`}
            >
              {line.text}
            </span>
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto mt-20 text-xl md:text-2xl leading-relaxed text-light font-light text-center px-4">
          Households and micro-producers feed clean power into Sunaryum's decentralized ledger, earning $SUN tokens per kilowatt-hour.
          By removing intermediaries and fees, Sunaryum ensures that energy producers receive real-time, transparent rewards for every watt they generate — securely tracked and verified across a modular, open blockchain.
        </div>
      </section>

      {/* Why Section */}
      <section id="why" className="bg-graybg py-24 md:py-32 px-[5%]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4">Why Sunaryum?</h2>
            <span className="text-primary font-bold tracking-widest uppercase">Transact Energy</span>
          </div>
          
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-10">
            {[
              { title: "Tokenize every watt", desc: "Turn clean energy into $SUN rewards per kWh—automatically." },
              { title: "Power anywhere", desc: "Deploy solar nodes in homes, offices, EV chargers or smart buildings." },
              { title: "Sell & trade", desc: "List your surplus on open energy markets—set your price, reach any buyer." },
              { title: "Scale with sunlight", desc: "The more you generate, the more you earn. No limits, no lock-ins." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-2xl font-semibold mb-4 text-dark flex items-center gap-3">
                  <i className="fa-solid fa-sun text-primary"></i>
                  {feature.title}
                </h3>
                <p className="text-light text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-work" className="py-24 md:py-32 bg-white px-[5%]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-dark text-center mb-20">Proof of Energy</h2>
          
          <div className="flex flex-col gap-24">
            {[
              {
                title: "1. Connect Your MicroNode",
                desc: "Install the Sunaryum MicroNode on your solar panel. Enter your wallet address to bind your energy production to your identity. Each kWh measurement is signed using your private key, ensuring authenticity and ownership.",
                img: "/assets/diagrams/diagram.png",
              },
              {
                title: "2. Secure Upload at Day's End",
                desc: "At midnight, the MicroNode compiles hourly readings into a Merkle Tree and transmits the data to a Full Node. Each submission is timestamped, signed, and queued for validation.",
                img: "/assets/web3.jpg",
                reverse: true,
              },
              {
                title: "3. Proof-of-Energy Consensus",
                desc: "Each night, a Full Node is selected through Verifiable Random Function (VRF) to propose the next block. This Proof-of-Energy consensus validates solar production with cryptographic fairness—no mining, just meaningful output.",
                img: "/assets/solarpanel.jpg",
              },
              {
                title: "4. Instant $SUN Minting",
                desc: "Once confirmed, each kWh is transformed into $SUN tokens and sent directly to your wallet. No fees, no intermediaries. You earn purely for the energy you've generated.",
                img: "/assets/banners/tesla.jpg",
                reverse: true,
              },
              {
                title: "5. Use Anywhere in the Network",
                desc: "Your $SUN tokens can be used across Sunaryum's smart city infrastructure—power EV stations, sell energy credits, or stake to support decentralized infrastructure. Your energy becomes usable currency.",
                img: "/assets/smartcities.jpg",
              },
            ].map((step, idx) => (
              <article key={idx} className={`flex flex-col ${step.reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 lg:gap-20`}>
                <div className="lg:w-1/2">
                  <h3 className="text-3xl font-semibold mb-6 text-dark">{step.title}</h3>
                  <p className="text-xl text-light leading-relaxed font-light">{step.desc}</p>
                </div>
                <div className="lg:w-1/2 w-full h-[300px] md:h-[400px] relative rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/5 mix-blend-multiply"></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
