'use client';

import React from 'react';

interface DashboardProps {
  reportData: any;
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ reportData, onBack }) => {
  return (
    <div className="min-h-screen p-6 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold">Financial Report</h1>
          <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded">
            Export PDF
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-sm text-gray-400 mb-2">Total Income</h3>
            <div className="text-2xl font-bold text-green-400">
              ₹{reportData.totalIncome.toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-sm text-gray-400 mb-2">Total Expenses</h3>
            <div className="text-2xl font-bold text-red-400">
              ₹{reportData.totalExpenses.toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-sm text-gray-400 mb-2">Net Flow</h3>
            <div className="text-2xl font-bold text-blue-400">
              ₹{reportData.netFlow.toLocaleString()}
            </div>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-sm text-gray-400 mb-2">Savings Rate</h3>
            <div className="text-2xl font-bold text-purple-400">
              {Math.round((reportData.netFlow / reportData.totalIncome) * 100)}%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Category Breakdown</h3>
            <div className="space-y-3">
              {Object.entries(reportData.categoryBreakdown).map(([category, amount]) => (
                <div key={category} className="flex justify-between items-center">
                  <span className="text-gray-300">{category}</span>
                  <span className="font-semibold">₹{(amount as number).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">AI Insights</h3>
            <div className="space-y-4">
              {reportData.insights.map((insight: any, index: number) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-400">{insight.title}</h4>
                  <p className="text-gray-400 text-sm mb-2">{insight.description}</p>
                  <p className="text-green-400 text-sm">💡 {insight.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;