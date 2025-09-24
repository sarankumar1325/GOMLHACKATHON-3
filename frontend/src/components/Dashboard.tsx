'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Download, TrendingUp, TrendingDown, DollarSign, 
  Calendar, Users, Lightbulb, PieChart as PieChartIcon, 
  BarChart3, AlertTriangle, CheckCircle, Target,
  CreditCard, Wallet, Receipt, Settings
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, Area, AreaChart } from 'recharts';

interface DashboardProps {
  reportData: any;
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ reportData, onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAgentTimeline, setShowAgentTimeline] = useState(false);
  
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </motion.button>
              
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Financial Intelligence Report</h1>
                <p className="text-gray-600 mt-1">
                  {reportData.analysisperiod} • Generated on {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="text-gray-600 hover:text-gray-900 p-2"
                onClick={() => setShowAgentTimeline(!showAgentTimeline)}
              >
                <Users className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:bg-gray-800 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Export Report</span>
              </motion.button>
            </div>
          </div>
          
          {/* Tab Navigation */}
          <div className="mt-6 border-b border-gray-200">
            <div className="flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'spending', label: 'Spending Analysis', icon: PieChartIcon },
                { id: 'insights', label: 'AI Insights', icon: Lightbulb },
                { id: 'budget', label: 'Budget Plan', icon: Target }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 pb-4 border-b-2 font-medium transition-colors
                    ${
                      activeTab === tab.id
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }
                  `}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Total Income',
                  value: reportData.totalIncome,
                  format: 'currency',
                  icon: Wallet,
                  color: 'text-green-600',
                  bgColor: 'bg-green-50',
                  change: '+2.4%'
                },
                {
                  title: 'Total Expenses',
                  value: reportData.totalExpenses,
                  format: 'currency',
                  icon: CreditCard,
                  color: 'text-red-600',
                  bgColor: 'bg-red-50',
                  change: '+8.2%'
                },
                {
                  title: 'Net Savings',
                  value: reportData.netFlow,
                  format: 'currency',
                  icon: TrendingUp,
                  color: 'text-blue-600',
                  bgColor: 'bg-blue-50',
                  change: '-4.1%'
                },
                {
                  title: 'Savings Rate',
                  value: Math.round((reportData.netFlow / reportData.totalIncome) * 100),
                  format: 'percent',
                  icon: Target,
                  color: 'text-purple-600',
                  bgColor: 'bg-purple-50',
                  change: '-2.8%'
                }
              ].map((metric) => (
                <motion.div
                  key={metric.title}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                      <metric.icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <div className={`text-sm font-medium ${
                      metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </div>
                  </div>
                  
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {metric.format === 'currency' 
                      ? `₹${metric.value.toLocaleString()}` 
                      : `${metric.value}%`
                    }
                  </div>
                  
                  <div className="text-gray-600 font-medium">{metric.title}</div>
                </motion.div>
              ))}
            </div>
            
            {/* Monthly Trend Chart */}
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Monthly Spending Trend</h3>
                <div className="text-sm text-gray-600">Last 6 months</div>
              </div>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[
                    { month: 'Apr', income: 70000, expenses: 28000 },
                    { month: 'May', income: 72000, expenses: 31000 },
                    { month: 'Jun', income: 69000, expenses: 29000 },
                    { month: 'Jul', income: 74000, expenses: 33000 },
                    { month: 'Aug', income: 73000, expenses: 30000 },
                    { month: 'Sep', income: 75000, expenses: 32450 }
                  ]}>
                    <defs>
                      <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} className="text-gray-600" />
                    <YAxis axisLine={false} tickLine={false} className="text-gray-600" 
                           tickFormatter={(value) => `₹${(value/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, '']} />
                    <Area dataKey="income" stroke="#10b981" fill="url(#incomeGradient)" strokeWidth={3} />
                    <Area dataKey="expenses" stroke="#ef4444" fill="url(#expenseGradient)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <Receipt className="w-6 h-6 text-indigo-600" />
                  <h3 className="font-semibold text-gray-900">Transaction Summary</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Transactions</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. per Transaction</span>
                    <span className="font-semibold">₹208</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Largest Transaction</span>
                    <span className="font-semibold">₹12,500</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold text-gray-900">Spending Patterns</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weekday Avg.</span>
                    <span className="font-semibold">₹890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weekend Avg.</span>
                    <span className="font-semibold">₹1,240</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Peak Day</span>
                    <span className="font-semibold">Saturday</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                  <h3 className="font-semibold text-gray-900">Financial Health</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Credit Score Impact</span>
                    <span className="font-semibold text-green-600">Positive</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Debt-to-Income</span>
                    <span className="font-semibold">12.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risk Level</span>
                    <span className="font-semibold text-green-600">Low</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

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