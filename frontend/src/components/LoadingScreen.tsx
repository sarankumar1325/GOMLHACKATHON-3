'use client';

import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  fileName: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ fileName }) => {
  const [progress, setProgress] = useState(0);
  const [currentAgent, setCurrentAgent] = useState(0);
  
  const agents = [
    { name: 'Profile Builder', description: 'Analyzing transaction patterns and categories...' },
    { name: 'Trend Analyzer', description: 'Detecting anomalies and monthly trends...' },
    { name: 'Budgeting Expert', description: 'Creating personalized budget recommendations...' },
    { name: 'Insight Compiler', description: 'Synthesizing findings into actionable insights...' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 5;
        if (newProgress >= 25 * (currentAgent + 1) && currentAgent < 3) {
          setCurrentAgent(prev => prev + 1);
        }
        return Math.min(newProgress, 100);
      });
    }, 200);

    return () => clearInterval(interval);
  }, [currentAgent]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-900">
      <div className="bg-gray-800 p-8 w-full max-w-4xl rounded-lg">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center mb-6">
            <span className="text-2xl animate-pulse">🧠</span>
          </div>
          
          <h1 className="text-3xl font-bold text-cyan-400 mb-4">
            AI Agents Processing Your Data
          </h1>
          
          <div className="bg-gray-700 px-6 py-3 inline-block rounded">
            <p className="text-gray-300 font-mono text-sm">
              {fileName}
            </p>
          </div>
        </div>

        {/* Global Progress */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-200">
              Overall Progress
            </span>
            <span className="text-lg font-mono text-cyan-400">
              {Math.round(progress)}%
            </span>
          </div>
          
          <div className="bg-gray-700 h-4 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Agent Steps */}
        <div className="space-y-6">
          {agents.map((agent, index) => {
            const isActive = index === currentAgent;
            const isCompleted = index < currentAgent;
            
            return (
              <div
                key={agent.name}
                className={`
                  bg-gray-700 p-6 flex items-center space-x-6 rounded-lg transition-all duration-500
                  ${isActive ? 'ring-2 ring-cyan-500 bg-gray-600' : ''}
                  ${isCompleted ? 'ring-1 ring-green-500' : ''}
                `}
              >
                {/* Agent Icon */}
                <div className={`
                  w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0
                  ${
                    isCompleted ? 'bg-green-500' :
                    isActive ? 'bg-cyan-500 animate-pulse' : 
                    'bg-gray-600'
                  }
                `}>
                  {isCompleted ? (
                    <span className="text-white text-2xl">✓</span>
                  ) : (
                    <span className="text-white font-bold">{index + 1}</span>
                  )}
                </div>

                {/* Agent Info */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-200">
                      {agent.name}
                    </h3>
                    
                    {isCompleted && (
                      <span className="text-green-400 text-sm font-semibold">
                        ✓ Completed
                      </span>
                    )}
                    
                    {isActive && (
                      <span className="text-cyan-400 text-sm font-mono">
                        Processing...
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-3">
                    {agent.description}
                  </p>
                  
                  {/* Agent Progress Bar */}
                  {(isActive || isCompleted) && (
                    <div className="bg-gray-800 h-2 rounded-full overflow-hidden">
                      <div
                        className={`
                          h-full rounded-full transition-all duration-300
                          ${isCompleted ? 'bg-green-500' : 'bg-cyan-500'}
                        `}
                        style={{ width: isCompleted ? '100%' : `${Math.max(0, (progress - index * 25))}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Processing Stats */}
        <div className="mt-12 grid grid-cols-3 gap-6">
          <div className="bg-gray-700 p-4 text-center rounded">
            <div className="text-2xl font-mono text-cyan-400 mb-1">
              {Math.max(156, Math.round(progress * 2))}
            </div>
            <div className="text-xs text-gray-500">Transactions</div>
          </div>
          
          <div className="bg-gray-700 p-4 text-center rounded">
            <div className="text-2xl font-mono text-green-400 mb-1">
              {Math.max(12, Math.round(progress / 8))}
            </div>
            <div className="text-xs text-gray-500">Categories</div>
          </div>
          
          <div className="bg-gray-700 p-4 text-center rounded">
            <div className="text-2xl font-mono text-yellow-400 mb-1">
              {Math.max(4, Math.round(progress / 25))}
            </div>
            <div className="text-xs text-gray-500">Patterns</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Processing locally for maximum privacy and security
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;