"use client";

import { useState } from "react";
import { Sparkles, Loader2, ArrowRight, Database, Server, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);

  const generateIdea = async () => {
    if (!topic) return;
    setLoading(true);
    // Simulating API call to OpenAI via LiteLLM/PocketBase backend
    setTimeout(() => {
      setIdea(`Here is a groundbreaking micro-SaaS idea for "${topic}":\n\nA platform that uses AI to analyze ${topic} data in real-time, providing actionable insights for creators and businesses. Monetize via a $9/mo subscription. Built using Next.js and PocketBase.`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-sm text-gray-300 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            PocketBase & Next.js Stack Live
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Multi-AI <span className="gradient-text">SaaS Factory</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A premium, ultra low-cost architecture for building multiple AI SaaS products on a shared €5/month backend.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {[
            { icon: <Database className="w-6 h-6 text-indigo-400" />, title: "Shared Database", desc: "One PocketBase instance powers all apps." },
            { icon: <Server className="w-6 h-6 text-pink-400" />, title: "Low-Cost Hosting", desc: "Dockerized via Coolify on Hetzner VPS." },
            { icon: <Zap className="w-6 h-6 text-amber-400" />, title: "Vibe Coding", desc: "90% AI-generated Next.js frontend." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center space-y-3"
            >
              <div className="p-3 bg-white/5 rounded-xl">{feature.icon}</div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8 rounded-3xl mt-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-indigo-400" />
              <h2 className="text-2xl font-bold">AI Idea Generator (Demo)</h2>
            </div>
            
            <div className="flex gap-4">
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter a niche (e.g. Fitness, Real Estate, DevTools)..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-gray-600"
                onKeyDown={(e) => e.key === 'Enter' && generateIdea()}
              />
              <button 
                onClick={generateIdea}
                disabled={loading || !topic}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate"}
              </button>
            </div>

            {idea && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="pt-6"
              >
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {idea}
                </div>
                <div className="mt-4 flex justify-end">
                  <button className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                    Save to PocketBase <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
