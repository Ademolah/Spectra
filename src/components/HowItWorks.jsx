import React from "react";
import { Github, Settings, Radar } from "lucide-react";

const steps = [
  {
    icon: <Github className="w-8 h-8 text-[#50D6FE]" />,
    title: "Connect Your Repo",
    description: "Login with GitHub and link your app repository in one click.",
  },
  {
    icon: <Settings className="w-8 h-8 text-[#50D6FE]" />,
    title: "Configure Build Settings",
    description: "Choose your build command, environment variables, and runtime.",
  },
  {
    icon: <Radar className="w-8 h-8 text-[#50D6FE]" />,
    title: "Deploy & Monitor",
    description: "Deploy instantly and monitor your app with real-time logs and metrics.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#f7fafe] py-20 px-6 text-[#00477B]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">How Spectra Works</h2>
        <p className="text-lg text-gray-600 mb-12">
          From code to cloud in under 60 seconds.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-sm text-gray-700">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
