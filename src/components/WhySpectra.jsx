import React from "react";
import { Rocket, TerminalSquare, BrainCog, Server } from "lucide-react";

const features = [
  {
    icon: <Rocket className="w-8 h-8 text-[#50D6FE]" />,
    title: "Instant Deployments",
    description: "Push your code and go live in seconds — it's that fast.",
  },
  {
    icon: <TerminalSquare className="w-8 h-8 text-[#50D6FE]" />,
    title: "Developer-Native Tools",
    description: "GitHub, Docker, and CLI integrations out of the box.",
  },
  {
    icon: <BrainCog className="w-8 h-8 text-[#50D6FE]" />,
    title: "AI-First Monitoring",
    description: "Spectra learns from your builds and optimizes performance.",
  },
  {
    icon: <Server className="w-8 h-8 text-[#50D6FE]" />,
    title: "Scalable Infrastructure",
    description: "Backed by AWS with global edge support and auto-scaling.",
  },
];

export default function WhySpectra() {
  return (
    <section id="features" className="py-20 bg-white text-[#00477B] px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">Why Choose Spectra?</h2>
        <p className="text-lg text-gray-600 mb-12">
          Everything you need to deploy, monitor, and scale your apps with ease.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 rounded-2xl shadow hover:shadow-lg transition bg-[#f9f9f9]"
            >
              <div>{item.icon}</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-700">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
