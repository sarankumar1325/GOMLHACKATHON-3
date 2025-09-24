'use client';

import React, { useState } from 'react';
import FileUpload from './FileUpload';

interface LandingPageProps {
  onFileUpload: (file: File) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onFileUpload }) => {
  const [showUpload, setShowUpload] = useState(false);

  if (showUpload) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          <FileUpload
            onFileUpload={(file) => {
              onFileUpload(file);
              setShowUpload(false);
            }}
            onBack={() => setShowUpload(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="w-24 h-24 mx-auto mb-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-2xl">🧠</span>
          </div>
          
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Multi-Agent UPI Finance Copilot
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Transform raw UPI transactions into personalized financial insights with autonomous AI agents. 
            One upload, one comprehensive report.
          </p>
          
          <button
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            onClick={() => setShowUpload(true)}
          >
            📤 Upload Your Data
          </button>
        </div>

        {/* Problem Framing */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">UPI is everywhere, but insights are nowhere</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl font-mono text-yellow-400 mb-4">₹2.3T</div>
              <p className="text-gray-300">UPI transactions monthly, yet most users have no spending insights</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl font-mono text-yellow-400 mb-4">87%</div>
              <p className="text-gray-300">of users can't categorize their monthly expenses accurately</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm">
              <div className="text-4xl font-mono text-yellow-400 mb-4">5hrs</div>
              <p className="text-gray-300">Average time to manually analyze transaction patterns</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-16">Autonomous Multi-Agent Processing</h2>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { name: "Profile Builder", desc: "Analyzes spending patterns and recurring transactions" },
              { name: "Trend Analyzer", desc: "Detects anomalies and month-over-month changes" },
              { name: "Budgeting Expert", desc: "Creates personalized budget allocations" },
              { name: "Insight Compiler", desc: "Synthesizes findings into actionable recommendations" }
            ].map((agent, index) => (
              <div key={agent.name} className="bg-gray-800/50 p-6 rounded-lg text-center backdrop-blur-sm">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <h3 className="font-mono text-lg mb-2 text-cyan-400">{agent.name}</h3>
                <p className="text-sm text-gray-400">{agent.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-gray-800/50 px-6 py-3 rounded-lg backdrop-blur-sm">
              <span className="text-gray-300">Controller initializes</span>
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-gray-300">Agents collaborate</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-gray-300">Single report generated</span>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8">Your Data, Your Device, Your Control</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              "No data sharing",
              "Single-output processing", 
              "Local CSV/XLSX analysis",
              "Encrypted processing",
              "GDPR compliant"
            ].map((signal) => (
              <div key={signal} className="bg-gray-800/50 px-4 py-2 text-sm rounded-lg backdrop-blur-sm">
                <span className="text-green-400 mr-2">✓</span>
                <span className="text-gray-300">{signal}</span>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-800/50 p-8 max-w-2xl mx-auto rounded-lg backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Ready to analyze your UPI transactions?</h3>
            <p className="text-gray-400 mb-6">
              Upload your CSV or XLSX file and get a comprehensive financial report in seconds.
              No signup required, no data stored.
            </p>
            <button
              className="bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 px-8 py-3 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              onClick={() => setShowUpload(true)}
            >
              📤 Get Started Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;