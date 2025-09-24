'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Shield, Zap, TrendingUp } from 'lucide-react';
import FileUpload from './FileUpload';

interface LandingPageProps {
  onFileUpload: (file: File) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onFileUpload }) => {
  const [showUpload, setShowUpload] = useState(false);

  if (showUpload) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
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
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900">FinanceAI</span>
            </div>
            <button
              onClick={() => setShowUpload(true)}
              className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium mb-8">
              <Zap className="w-4 h-4 mr-2" />
              AI-Powered Financial Intelligence
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Transform UPI Data into
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Smart Insights</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Upload your transaction data and let our multi-agent AI system generate comprehensive financial reports with personalized recommendations.
            </p>
            
            <div className="flex items-center justify-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowUpload(true)}
                className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold flex items-center space-x-2 hover:bg-gray-800 transition-colors shadow-lg"
              >
                <span>Analyze My Transactions</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <button className="text-gray-600 hover:text-gray-900 font-medium">
                View Sample Report
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Intelligent Financial Analysis
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Four specialized AI agents work together to analyze your spending patterns and provide actionable insights.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Brain,
                title: "Profile Builder",
                desc: "Analyzes spending patterns and recurring transactions with 95% accuracy"
              },
              {
                icon: TrendingUp,
                title: "Trend Analyzer",
                desc: "Detects anomalies and month-over-month changes in your spending"
              },
              {
                icon: Shield,
                title: "Budgeting Expert",
                desc: "Creates personalized budget allocations based on your lifestyle"
              },
              {
                icon: Zap,
                title: "Insight Compiler",
                desc: "Synthesizes findings into clear, actionable recommendations"
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium mb-8">
            <Shield className="w-4 h-4 mr-2" />
            Privacy-First Approach
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Your Financial Data Stays Private
          </h2>
          
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            All processing happens locally on your device. No data is transmitted to external servers or stored in our systems.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Local Processing",
                desc: "Analysis runs entirely in your browser"
              },
              {
                title: "Zero Data Storage",
                desc: "No transaction data is saved or transmitted"
              },
              {
                title: "GDPR Compliant",
                desc: "Meets all privacy and security standards"
              }
            ].map((item) => (
              <div key={item.title} className="bg-white p-6 rounded-2xl border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowUpload(true)}
            className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-semibold flex items-center space-x-2 mx-auto hover:bg-gray-800 transition-colors shadow-lg"
          >
            <span>Start Your Analysis</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </section>
      </div>
    </div>
  );
};

export default LandingPage;