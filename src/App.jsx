import React, { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Brain,
  Database,
  Search,
  Hammer,
  History,
  DollarSign,
  Zap,
  Box,
  Pause,
  Code,
  CheckCircle,
  FileJson,
  Factory,
  Layers,
  MessageSquare,
  ArrowDown,
  ShoppingBag,
  Star,
  Maximize,
  Minimize,
} from "lucide-react";

// --- STYLES & FONTS ---
const FunkoStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800;900&display=swap');
    
    body {
      font-family: 'Montserrat', sans-serif;
    }
    
    .funko-blue { color: #005596; }
    .bg-funko-blue { background-color: #005596; }
    .funko-red { color: #e60012; }
    .bg-funko-red { background-color: #e60012; }
    
    .pop-shadow {
      box-shadow: 5px 5px 0px rgba(0,0,0,0.1);
    }
    
    .card-hover:hover {
      transform: translateY(-5px);
      box-shadow: 8px 8px 0px rgba(0, 85, 150, 0.1);
    }
  `}</style>
);

// --- SHARED COMPONENTS ---

const Slide = ({ children, isActive }) => {
  if (!isActive) return null;
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-4 md:p-8 animate-in fade-in duration-500">
      {children}
    </div>
  );
};

// --- SLIDE 3: ARCHITECTURE DIAGRAM ---

const ArchitectureDiagram = () => (
  <div className="w-full max-w-6xl h-full flex flex-col items-center justify-center py-4 relative scale-90 md:scale-100">
    {/* STEP 1: CONFIGURATION */}
    <div className="z-10">
      <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-xl border-2 border-gray-800 flex items-center gap-3">
        <FileJson className="w-6 h-6 text-[#00aeef]" />
        <div className="text-left">
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">
            Input Data
          </div>
          <div className="font-extrabold font-mono text-sm text-white tracking-wide">
            AgentConfig
          </div>
        </div>
      </div>
    </div>

    {/* Connector 1 */}
    <div className="h-10 w-1 bg-gray-200 my-1"></div>

    {/* STEP 2: THE FACTORY */}
    <div className="z-10 w-full flex justify-center">
      <div className="bg-[#005596] text-white px-12 py-5 rounded-2xl shadow-xl flex flex-col items-center relative pop-shadow border-2 border-blue-800">
        <div className="flex items-center gap-3 mb-1">
          <Factory className="w-8 h-8 text-white" />
          <span className="font-black text-xl tracking-tighter">
            AGENT FACTORY
          </span>
        </div>
        <span className="text-[10px] text-blue-200 font-bold uppercase tracking-widest bg-blue-900/30 px-2 py-1 rounded">
          The Orchestrator
        </span>
      </div>
    </div>

    {/* Connector 2 (Branching) */}
    <div className="relative h-14 w-full max-w-2xl">
      <div className="absolute left-1/2 top-0 h-6 w-1 bg-gray-200 -translate-x-1/2"></div>
      <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded"></div>
      <div className="absolute top-6 left-0 h-8 w-1 bg-gray-200"></div>{" "}
      {/* Left */}
      <div className="absolute top-6 left-1/2 h-8 w-1 bg-gray-200 -translate-x-1/2"></div>{" "}
      {/* Center */}
      <div className="absolute top-6 right-0 h-8 w-1 bg-gray-200"></div>{" "}
      {/* Right */}
    </div>

    {/* STEP 3: SUB-FACTORIES (Modules) */}
    <div className="w-full max-w-3xl flex justify-between gap-6 z-10">
      {/* LLM */}
      <div className="flex-1 bg-white p-4 rounded-xl border-2 border-gray-100 flex flex-col items-center card-hover transition-all duration-300">
        <div className="bg-pink-100 p-3 rounded-full mb-3 border-2 border-pink-200">
          <Brain className="w-6 h-6 text-pink-600" />
        </div>
        <div className="font-bold text-gray-800 text-sm mb-2 uppercase tracking-wide">
          LLM Model
        </div>
        <div className="text-[10px] font-bold text-gray-500 text-center bg-gray-50 px-2 py-2 rounded-lg w-full font-mono border border-gray-200 leading-relaxed">
          OpenAI
          <br />
          Anthropic
          <br />
          Gemini
        </div>
      </div>

      {/* Memory */}
      <div className="flex-1 bg-white p-4 rounded-xl border-2 border-gray-100 flex flex-col items-center card-hover transition-all duration-300">
        <div className="bg-orange-100 p-3 rounded-full mb-3 border-2 border-orange-200">
          <History className="w-6 h-6 text-orange-600" />
        </div>
        <div className="font-bold text-gray-800 text-sm mb-2 uppercase tracking-wide">
          Memory Type
        </div>
        <div className="text-[10px] font-bold text-gray-500 text-center bg-gray-50 px-2 py-2 rounded-lg w-full font-mono border border-gray-200 leading-relaxed">
          Redis
          <br />
          Postgres
          <br />
          Stateless
        </div>
      </div>

      {/* Retrieval */}
      <div className="flex-1 bg-white p-4 rounded-xl border-2 border-gray-100 flex flex-col items-center card-hover transition-all duration-300">
        <div className="bg-blue-100 p-3 rounded-full mb-3 border-2 border-blue-200">
          <Database className="w-6 h-6 text-blue-600" />
        </div>
        <div className="font-bold text-gray-800 text-sm mb-2 uppercase tracking-wide">
          Retrieval Strategy
        </div>
        <div className="text-[10px] font-bold text-gray-500 text-center bg-gray-50 px-2 py-2 rounded-lg w-full font-mono border border-gray-200 leading-relaxed">
          Pinecone
          <br />
          Chroma
          <br />
          PGVector
        </div>
      </div>
    </div>

    {/* Connector 3 (Merging) */}
    <div className="relative h-14 w-full max-w-2xl mt-2">
      <div className="absolute top-0 left-0 h-6 w-1 bg-gray-200"></div>
      <div className="absolute top-0 left-1/2 h-6 w-1 bg-gray-200 -translate-x-1/2"></div>
      <div className="absolute top-0 right-0 h-6 w-1 bg-gray-200"></div>
      <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 rounded"></div>
      <div className="absolute top-6 left-1/2 h-8 w-1 bg-gray-200 -translate-x-1/2"></div>
    </div>

    {/* STEP 4: OUTPUT */}
    <div className="z-10">
      <div className="bg-white border-2 border-[#005596] text-[#005596] px-10 py-3 rounded-full shadow-lg flex items-center gap-4 hover:scale-105 transition-transform duration-300 cursor-default pop-shadow">
        <div className="bg-blue-50 p-2 rounded-full">
          <Layers className="w-6 h-6 text-[#005596]" />
        </div>
        <div className="text-center">
          <div className="font-black text-lg leading-tight tracking-tight">
            AGENT
          </div>
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            Ready Instance
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- SHARED FUNKO COMPONENT ---

const FunkoAvatar = ({ llm, memory, retrieval }) => {
  const headColor = { base: "#fca5a5", highlight: "#fecaca" }; // Pink Skin

  const getBodyStyle = () => {
    if (memory === "heavy") return "armor";
    if (memory === "agile") return "vest";
    return "tshirt";
  };

  const bodyStyle = getBodyStyle();

  return (
    <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-2xl">
      <defs>
        <radialGradient id="headGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor={headColor.highlight} />
          <stop offset="100%" stopColor={headColor.base} />
        </radialGradient>
        <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* --- BODY LAYER --- */}
      <g transform="translate(60, 130)">
        {/* Legs */}
        <path d="M20,60 L20,90 A5,5 0 0,0 30,90 L30,60" fill="#334155" />
        <path d="M50,60 L50,90 A5,5 0 0,0 60,90 L60,60" fill="#334155" />

        {/* Torso Base */}
        <rect
          x="15"
          y="0"
          width="50"
          height="60"
          rx="10"
          fill={
            memory === "heavy"
              ? "#1e293b"
              : memory === "agile"
                ? "#f97316"
                : "#94a3b8"
          }
        />

        {/* Body Details based on Memory */}
        {bodyStyle === "armor" && (
          <>
            <rect
              x="10"
              y="5"
              width="60"
              height="15"
              rx="5"
              fill="url(#metalGrad)"
            />
            <rect x="25" y="25" width="30" height="30" rx="2" fill="#0f172a" />
            <circle cx="30" cy="35" r="2" fill="#10b981" />
            <circle cx="30" cy="45" r="2" fill="#10b981" />
            <path
              d="M5,10 L15,10 M65,10 L75,10"
              stroke="#64748b"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}
        {bodyStyle === "vest" && (
          <>
            <rect x="15" y="0" width="50" height="60" rx="10" fill="#c2410c" />
            <path
              d="M15,10 L65,10 M15,30 L65,30"
              stroke="#7c2d12"
              strokeWidth="2"
            />
            <rect x="20" y="35" width="15" height="15" fill="#7c2d12" rx="2" />
            <rect x="45" y="35" width="15" height="15" fill="#7c2d12" rx="2" />
          </>
        )}
        {bodyStyle === "tshirt" && (
          <path
            d="M40,15 L40,45"
            stroke="white"
            strokeWidth="2"
            opacity="0.5"
          />
        )}
      </g>

      {/* --- HEAD LAYER --- */}
      <g transform="translate(15, 10)">
        {/* Main Head Shape - Wider (170px) */}
        <rect
          x="0"
          y="0"
          width="170"
          height="120"
          rx="40"
          fill="url(#headGrad)"
          className="transition-all duration-500"
        />

        {/* Shadow under chin */}
        <path d="M45,120 Q85,130 125,120" fill="black" opacity="0.1" />

        {/* Eyes (Wider Apart) */}
        <circle cx="50" cy="70" r="16" fill="#111" />
        <circle cx="55" cy="66" r="4" fill="white" opacity="0.9" />

        <circle cx="120" cy="70" r="16" fill="#111" />
        <circle cx="125" cy="66" r="4" fill="white" opacity="0.9" />

        {/* Nose */}
        <path
          d="M83,85 Q85,90 87,85"
          stroke="black"
          strokeWidth="2"
          fill="none"
          opacity="0.2"
        />

        {/* Head Details based on LLM */}
        {llm === "basic" && (
          <g>
            {/* Standard Hair (Yellow) */}
            <path
              d="M0,40 Q10,0 40,0 L130,0 Q160,0 170,40 L170,50 Q160,20 130,20 L40,20 Q10,20 0,50 Z"
              fill="#eab308"
            />
            <path d="M0,40 L0,90 Q10,100 20,80 L20,40" fill="#eab308" />
          </g>
        )}
        {llm === "smart" && (
          <g>
            {/* Glasses */}
            <circle
              cx="50"
              cy="70"
              r="22"
              stroke="#1e293b"
              strokeWidth="5"
              fill="none"
              opacity="0.8"
            />
            <circle
              cx="120"
              cy="70"
              r="22"
              stroke="#1e293b"
              strokeWidth="5"
              fill="none"
              opacity="0.8"
            />
            <line
              x1="72"
              y1="70"
              x2="98"
              y2="70"
              stroke="#1e293b"
              strokeWidth="5"
              opacity="0.8"
            />
            {/* Hair Tuft (Brown) */}
            <path
              d="M40,0 Q85,-20 130,0"
              fill="#78350f"
              stroke="#78350f"
              strokeWidth="15"
              strokeLinecap="round"
            />
          </g>
        )}
        {llm === "creative" && (
          <g>
            {/* Visor Effect */}
            <rect
              x="30"
              y="55"
              width="110"
              height="30"
              rx="5"
              fill="#0ea5e9"
              opacity="0.5"
            />
            <rect
              x="35"
              y="65"
              width="100"
              height="2"
              fill="white"
              opacity="0.8"
            />
            {/* Antenna */}
            <line
              x1="150"
              y1="60"
              x2="165"
              y2="30"
              stroke="#94a3b8"
              strokeWidth="3"
            />
            <circle
              cx="165"
              cy="30"
              r="5"
              fill="#ef4444"
              className="animate-pulse"
            />
          </g>
        )}
      </g>

      {/* --- HAND & TOOL LAYER --- */}
      <g transform="translate(130, 140)">
        {/* The Hand */}
        <circle
          cx="0"
          cy="0"
          r="12"
          fill={headColor.base}
          stroke="rgba(0,0,0,0.1)"
          strokeWidth="1"
        />

        {/* The Tool Prop */}
        <g transform="translate(0, -10) rotate(-15)">
          {retrieval === "basic" && (
            <g transform="translate(-15, -35)">
              <circle
                cx="15"
                cy="15"
                r="18"
                stroke="#334155"
                strokeWidth="4"
                fill="#bae6fd"
                opacity="0.8"
              />
              <line
                x1="15"
                y1="35"
                x2="15"
                y2="55"
                stroke="#334155"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M10,10 L20,20"
                stroke="white"
                strokeWidth="2"
                opacity="0.6"
              />
            </g>
          )}
          {retrieval === "advanced" && (
            <g transform="translate(-20, -40)">
              <rect
                x="0"
                y="0"
                width="40"
                height="40"
                rx="8"
                fill="#6366f1"
                className="animate-pulse"
              />
              <path
                d="M10,20 L30,20 M20,10 L20,30"
                stroke="white"
                strokeWidth="2"
              />
              <circle
                cx="20"
                cy="20"
                r="12"
                stroke="white"
                strokeWidth="1"
                fill="none"
                opacity="0.5"
              />
            </g>
          )}
          {retrieval === "hybrid" && (
            <g transform="translate(-15, -45)">
              <rect x="10" y="0" width="10" height="50" fill="#eab308" rx="2" />
              <path d="M15,0 L5,10 L15,10" fill="#9ca3af" /> {/* Blade */}
              <path d="M15,5 L25,15 L15,15" fill="#9ca3af" /> {/* Saw */}
              <circle cx="15" cy="40" r="3" fill="black" opacity="0.2" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};

// --- SLIDE 4: THE IMPROVED BUILDER ---

const IDEBlock = ({ llm, memory, retrieval }) => {
  const codeString = `const agentConfig = {
  name: "custom-agent-v1",
  
  llm: {
    provider: "${llm === "basic" ? "openai" : llm === "smart" ? "anthropic" : "google"}",
    model: "${llm === "basic" ? "gpt-4o" : llm === "smart" ? "claude-3.5-sonnet" : "gemini-1.5-pro"}", 
  },

  memory: {
    type: "${memory === "light" ? "none" : memory === "agile" ? "redis-session" : "postgres-history"}",
    retention: "${memory === "heavy" ? "infinite" : "24h"}"
  },

  retrieval: {
    strategy: "${retrieval === "basic" ? "keyword" : retrieval === "advanced" ? "vector-similarity" : "hybrid-rerank"}",
    source: "knowledge-base"
  }
};

const agent = AgentFactory.create(agentConfig);`;

  return (
    <div className="bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden text-xs font-mono text-gray-300 w-full h-full border border-gray-700 flex flex-col pop-shadow">
      <div className="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-black">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-gray-400 text-[10px]">agent_factory_demo.ts</span>
        <div className="w-10"></div>
      </div>
      <div className="p-4 overflow-y-auto flex-1 relative">
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-[#1e1e1e] border-r border-[#333] text-gray-600 text-right pr-2 pt-4 select-none leading-relaxed">
          {codeString.split("\n").map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="pl-6 leading-relaxed">
          {codeString.split("\n").map((line, i) => (
            <div
              key={i}
              className={`transition-colors duration-300 ${line.includes(llm === "basic" ? "openai" : llm === "smart" ? "anthropic" : "google") || line.includes(memory === "light" ? "none" : memory === "agile" ? "redis" : "postgres") || line.includes(retrieval === "basic" ? "keyword" : retrieval === "advanced" ? "vector" : "hybrid") ? "bg-[#37373d] -mx-4 px-10 border-l-2 border-blue-400" : ""}`}
            >
              <span className="text-[#569cd6]">{line.split(":")[0]}</span>
              {line.includes(":") && ":"}
              <span className="text-[#ce9178]">{line.split(":")[1]}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

// Now accepts props for state lifting
const RAGBuilder = ({ config, setConfig }) => {
  const { llm, memory, retrieval } = config;

  const ControlGroup = ({ title, icon: Icon, children }) => (
    <div className="bg-white rounded-xl p-4 shadow-sm border-2 border-gray-100">
      <div className="flex items-center gap-2 mb-3 text-xs font-black text-[#005596] uppercase tracking-widest">
        <Icon className="w-4 h-4" /> {title}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );

  const SelectionBtn = ({ active, onClick, label, sub }) => (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-lg text-sm transition-all border-2 group relative overflow-hidden ${active ? "bg-[#005596] border-[#005596] text-white shadow-md" : "border-gray-200 bg-white hover:border-[#005596] text-gray-600"}`}
    >
      <div className="font-bold relative z-10">{label}</div>
      <div
        className={`text-[10px] uppercase font-bold relative z-10 ${active ? "text-blue-200" : "text-gray-400"}`}
      >
        {sub}
      </div>
    </button>
  );

  return (
    <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-6 h-[550px]">
      <div className="w-full lg:w-1/4 flex flex-col gap-3 overflow-y-auto pr-2">
        <ControlGroup title="Intelligence" icon={Brain}>
          <SelectionBtn
            active={llm === "basic"}
            onClick={() => setConfig({ ...config, llm: "basic" })}
            label="Standard"
            sub="GPT-4o"
          />
          <SelectionBtn
            active={llm === "smart"}
            onClick={() => setConfig({ ...config, llm: "smart" })}
            label="Analytical"
            sub="Claude 3.5"
          />
          <SelectionBtn
            active={llm === "creative"}
            onClick={() => setConfig({ ...config, llm: "creative" })}
            label="Fast"
            sub="Gemini Flash"
          />
        </ControlGroup>
        <ControlGroup title="Memory" icon={History}>
          <SelectionBtn
            active={memory === "light"}
            onClick={() => setConfig({ ...config, memory: "light" })}
            label="Stateless"
            sub="No memory"
          />
          <SelectionBtn
            active={memory === "agile"}
            onClick={() => setConfig({ ...config, memory: "agile" })}
            label="Short Term"
            sub="Redis Session"
          />
          <SelectionBtn
            active={memory === "heavy"}
            onClick={() => setConfig({ ...config, memory: "heavy" })}
            label="Long Term"
            sub="Postgres History"
          />
        </ControlGroup>
        <ControlGroup title="Retrieval" icon={Search}>
          <SelectionBtn
            active={retrieval === "basic"}
            onClick={() => setConfig({ ...config, retrieval: "basic" })}
            label="Keyword"
            sub="Fast match"
          />
          <SelectionBtn
            active={retrieval === "advanced"}
            onClick={() => setConfig({ ...config, retrieval: "advanced" })}
            label="Semantic"
            sub="Vector Search"
          />
          <SelectionBtn
            active={retrieval === "hybrid"}
            onClick={() => setConfig({ ...config, retrieval: "hybrid" })}
            label="Hybrid"
            sub="Vector + Rerank"
          />
        </ControlGroup>
      </div>

      <div className="w-full lg:w-2/4 bg-gray-100 rounded-2xl shadow-inner border border-gray-200 flex flex-col items-center justify-center py-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-white opacity-50"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        ></div>

        <div className="z-10 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-gray-500 border border-gray-200 mb-8 shadow-sm flex items-center gap-2 absolute top-4 uppercase tracking-wider">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>{" "}
          Build Preview
        </div>
        <div className="relative z-10 filter drop-shadow-xl transition-all duration-300 w-64 h-80 hover:scale-105 cursor-pointer">
          <FunkoAvatar llm={llm} memory={memory} retrieval={retrieval} />
        </div>
        <div className="absolute bottom-6 text-center z-10 opacity-60">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            Agent Configuration v1.0
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/4 h-full hidden lg:block">
        <IDEBlock llm={llm} memory={memory} retrieval={retrieval} />
      </div>
    </div>
  );
};

// --- SLIDE 2 COMPONENTS ---
const FunkoBox = () => (
  <div className="relative w-72 h-96 bg-white border-4 border-gray-200 rounded-lg shadow-2xl flex flex-col overflow-hidden transform hover:scale-105 transition-transform duration-300 pop-shadow">
    <div className="h-16 bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-between px-4">
      <span className="text-white font-black italic text-2xl tracking-tighter drop-shadow-md">
        Pop!
      </span>
      <div className="flex flex-col items-end">
        <span className="text-white font-mono bg-black/20 px-2 py-0.5 rounded text-xs">
          AGENTS
        </span>
        <span className="text-white font-black text-xl leading-none">01</span>
      </div>
    </div>
    <div className="flex-1 bg-white p-4 relative">
      <div className="w-full h-full border-4 border-gray-200 rounded-lg bg-gray-50 z-10 relative shadow-inner overflow-hidden">
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 scale-100 opacity-100">
          <div className="w-56 h-72">
            <FunkoAvatar llm="basic" memory="light" retrieval="basic" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-0 transform -rotate-12 bg-[#e60012] text-white text-xs font-black px-3 py-1 shadow-lg border-2 border-white z-20">
        LIMITED EDITION
      </div>
    </div>
    <div className="h-20 bg-[#005596] p-3 flex flex-col justify-center relative overflow-hidden">
      <div className="text-white font-black text-2xl leading-none uppercase tracking-tight relative z-10">
        CristiAI
      </div>
      <div className="text-blue-200 text-xs font-bold uppercase tracking-widest relative z-10">
        The Original Prototype
      </div>
      <div className="absolute right-[-10px] bottom-[-10px] text-blue-900 opacity-20 transform rotate-12">
        <Box className="w-24 h-24" />
      </div>
    </div>
  </div>
);

// --- MAIN APP ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // Lifted State for persistence
  const [config, setConfig] = useState({
    llm: "basic",
    memory: "light",
    retrieval: "basic",
  });

  const toggleFullscreen = async () => {
    try {
      const elem = document.documentElement;
      if (!isFullscreen) {
        if (elem.requestFullscreen) {
          await elem.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  const slides = [
    // Slide 1: Intro
    <div className="text-center max-w-5xl">
      <FunkoStyles />
      <div className="mb-8 flex justify-center">
        <div className="bg-[#005596] p-8 rounded-[2rem] shadow-2xl rotate-3 transform hover:rotate-0 transition-all duration-500 pop-shadow border-4 border-white">
          <Layers className="w-24 h-24 text-white" />
        </div>
      </div>
      <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-6 leading-tight tracking-tighter">
        RAG SYSTEM <br />
        <span className="text-[#005596]">DESIGN</span>
      </h1>
      <p className="text-2xl text-gray-500 font-bold max-w-3xl mx-auto uppercase tracking-wide">
        Scalable & Modular Architecture for{" "}
        <span className="text-[#e60012]">CristiAI</span>
      </p>

      <div className="mt-16 p-6 bg-white border-2 border-gray-100 rounded-2xl inline-flex items-center gap-4 text-gray-600 text-sm max-w-xl mx-auto shadow-xl">
        <div className="bg-yellow-400 p-2 rounded-full text-yellow-900">
          <Star className="w-5 h-5 fill-current" />
        </div>
        <div className="text-left font-medium">
          <strong>Disclaimer:</strong> System design patterns are usually
          technical and abstract. To make this digestible (and actually fun), we
          will explain everything using{" "}
          <span className="font-bold underline decoration-yellow-500">
            Funko Pops
          </span>
          .
        </div>
      </div>
    </div>,

    // Slide 2: The History
    <div className="flex flex-col md:flex-row items-center gap-20 max-w-7xl w-full px-8">
      <div className="flex-1 space-y-8">
        <div className="flex items-center gap-4 border-b-4 border-gray-100 pb-6">
          <span className="bg-[#005596] text-white px-4 py-1.5 rounded-full font-black text-sm uppercase tracking-wider">
            2024 Origin
          </span>
          <h2 className="text-5xl font-black text-gray-900 tracking-tight">
            CristiAI Begins
          </h2>
        </div>

        <p className="text-xl text-gray-600 leading-relaxed font-medium">
          It started as a POC for agents. Then, we tested it{" "}
          <strong>User-Facing</strong>. The results were startling.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white p-5 rounded-xl border-2 border-gray-100 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-extrabold text-gray-800 text-lg uppercase">
                Quality Parity
              </p>
              <p className="text-sm text-gray-500 font-semibold">
                Within 10-15% of market leaders.
              </p>
            </div>
          </div>
          <div className="bg-white p-5 rounded-xl border-2 border-gray-100 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-extrabold text-gray-800 text-lg uppercase">
                Massive Savings
              </p>
              <p className="text-sm text-gray-500 font-semibold">
                ~40x cheaper to run.
              </p>
            </div>
          </div>
        </div>

        <p className="text-gray-400 font-bold italic pl-4 border-l-4 border-gray-200">
          "But like the first ever Funko Pop... it was a collector's item. Not
          built for mass production."
        </p>
      </div>

      <div className="flex-1 flex justify-center items-center">
        <div className="cursor-pointer">
          <FunkoBox />
          <p className="text-center mt-8 text-gray-300 font-black text-xs uppercase tracking-[0.3em]">
            Figure 01: The Monolith
          </p>
        </div>
      </div>
    </div>,

    // Slide 3: The Architecture Diagram
    <div className="w-full flex flex-col items-center">
      <div className="mb-3 text-center">
        <h2 className="text-4xl font-black text-gray-900 mb-2 uppercase tracking-tight">
          The Architecture Upgrade
        </h2>
      </div>
      <div className="bg-white p-4 rounded-[2rem] shadow-2xl border-2 border-gray-100 w-full max-w-6xl">
        <ArchitectureDiagram />
      </div>
    </div>,

    // Slide 4: The Interactive Solution (PERSISTENT STATE)
    <div className="w-full flex flex-col items-center">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-black text-gray-900 flex items-center justify-center gap-3 uppercase tracking-tight">
          <Code className="w-8 h-8 text-[#005596]" />
          The Configuration-Driven Solution
        </h2>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-sm mt-2">
          Factory Pattern + Modularization
        </p>
      </div>
      <RAGBuilder config={config} setConfig={setConfig} />
    </div>,

    // Slide 5: Recap (USES PERSISTENT STATE)
    <div className="flex flex-col md:flex-row items-center gap-16 max-w-6xl w-full px-4">
      <div className="flex-1 flex flex-col items-center">
        <div className="relative w-80 h-96 filter drop-shadow-2xl">
          {/* THIS FUNKO IS NOW YOUR CUSTOM BUILD */}
          <FunkoAvatar
            llm={config.llm}
            memory={config.memory}
            retrieval={config.retrieval}
          />
          <div className="absolute -bottom-6 -right-6 bg-[#00aeef] text-white font-black text-xl px-6 py-3 rounded-full shadow-xl border-4 border-white transform rotate-[-5deg] animate-bounce">
            v2.0 READY
          </div>
        </div>
        <p className="mt-10 text-gray-300 font-black text-sm uppercase tracking-[0.2em]">
          Config: {config.llm} / {config.memory}
        </p>
      </div>

      <div className="flex-1 space-y-8">
        <h2 className="text-5xl font-black text-gray-900 mb-8 leading-none tracking-tighter">
          We didn't just refactor code.
          <br />
          <span className="text-[#005596]">We unlocked scale.</span>
        </h2>

        {/* Benefit 1 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group flex items-start gap-4">
          <div className="bg-indigo-100 p-3 rounded-xl group-hover:bg-[#005596] transition-colors duration-300">
            <Code className="w-6 h-6 text-indigo-600 group-hover:text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg uppercase">
              Engineering Excellence
            </h3>
            <p className="text-gray-500 text-sm font-semibold mt-1">
              Decoupled logic via <strong>Modularization</strong>. Swap LLMs or
              Vector DBs instantly.
            </p>
          </div>
        </div>

        {/* Benefit 2 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group flex items-start gap-4">
          <div className="bg-purple-100 p-3 rounded-xl group-hover:bg-purple-600 transition-colors duration-300">
            <Zap className="w-6 h-6 text-purple-600 group-hover:text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg uppercase">
              Product Velocity
            </h3>
            <p className="text-gray-500 text-sm font-semibold mt-1">
              <strong>Configuration-Driven.</strong> When GPT-5 drops, we just
              update a JSON file.
            </p>
          </div>
        </div>

        {/* Benefit 3 */}
        <div className="bg-white p-5 rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 group flex items-start gap-4">
          <div className="bg-green-100 p-3 rounded-xl group-hover:bg-green-600 transition-colors duration-300">
            <CheckCircle className="w-6 h-6 text-green-600 group-hover:text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg uppercase">
              Business Impact
            </h3>
            <p className="text-gray-500 text-sm font-semibold mt-1">
              <strong>~40x cheaper</strong> than Fin, with comparable quality
              metrics.
            </p>
          </div>
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-blue-100">
      <div className="fixed top-0 left-0 h-2 bg-gray-100 w-full z-50">
        <div
          className="h-full bg-[#005596] transition-all duration-500 ease-out"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
      <div className="h-screen pt-4 pb-20 overflow-hidden relative flex items-center justify-center">
        <Slide isActive={true}>{slides[currentSlide]}</Slide>
      </div>
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 flex justify-between items-center z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
          disabled={currentSlide === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${currentSlide === 0 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"}`}
        >
          <ArrowLeft className="w-5 h-5" /> PREVIOUS
        </button>
        <div className="flex items-center gap-4">
          <span className="text-gray-300 font-black text-xs tracking-widest hidden md:block">
            SLIDE {currentSlide + 1} / {slides.length}
          </span>
          <button
            onClick={toggleFullscreen}
            className="text-gray-600 hover:bg-gray-100 p-3 rounded-full transition-all"
            title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <Minimize className="w-5 h-5" />
            ) : (
              <Maximize className="w-5 h-5" />
            )}
          </button>
        </div>
        <button
          onClick={() =>
            setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))
          }
          disabled={currentSlide === slides.length - 1}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 ${currentSlide === slides.length - 1 ? "text-gray-300 cursor-not-allowed bg-gray-100 shadow-none" : "bg-[#005596] text-white"}`}
        >
          NEXT <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
