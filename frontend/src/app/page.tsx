'use client';

import { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import Dashboard from '@/components/Dashboard';
import LoadingScreen from '@/components/LoadingScreen';

type AppState = 'landing' | 'loading' | 'dashboard';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [reportData, setReportData] = useState<any>(null);

  const handleFileUpload = async (file: File) => {
    setUploadedFile(file);
    setAppState('loading');
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Mock report data
      const mockReport = {
        reportId: 'RPT001',
        generatedAt: new Date(),
        analysisperiod: 'September 2024',
        totalIncome: 75000,
        totalExpenses: 32450,
        netFlow: 42550,
        categoryBreakdown: {
          'Food Delivery': 8500,
          'Groceries': 12000,
          'Utilities': 4500,
          'Entertainment': 3200,
          'Travel': 2750,
          'Others': 1500
        },
        topMerchants: [
          { name: 'Swiggy', amount: 6500, transactions: 24, change: 15 },
          { name: 'BigBasket', amount: 5200, transactions: 8, change: -5 },
          { name: 'BookMyShow', amount: 3200, transactions: 6, change: 22 },
          { name: 'Uber', amount: 2750, transactions: 12, change: 8 },
          { name: 'Zomato', amount: 2000, transactions: 15, change: -12 }
        ],
        insights: [
          {
            title: 'Food Delivery Spike',
            description: 'Your food delivery spending increased by 22% this month',
            impact: 'high',
            tip: 'Consider meal prep to reduce delivery costs by ₹3,000/month'
          },
          {
            title: 'Stable Utilities',
            description: 'Utility payments remain consistent with seasonal patterns',
            impact: 'neutral',
            tip: 'Your essential spending is well-managed'
          },
          {
            title: 'Entertainment Budget',
            description: 'Entertainment spending is within healthy limits',
            impact: 'positive',
            tip: 'Current entertainment budget supports work-life balance'
          }
        ],
        budgetRecommendations: {
          essentials: { recommended: 37500, current: 28500, status: 'good' },
          discretionary: { recommended: 22500, current: 15950, status: 'good' },
          savings: { recommended: 15000, current: 30000, status: 'excellent' }
        },
        agentTimeline: [
          {
            agent: 'Profile Builder',
            message: 'Analyzed 156 transactions across 12 categories. Identified 4 recurring payment patterns.',
            timestamp: new Date(),
            confidence: 0.92
          },
          {
            agent: 'Trend Analyzer',
            message: 'Detected 22% increase in food delivery spend. Weekend spending spikes noted.',
            timestamp: new Date(),
            confidence: 0.87
          },
          {
            agent: 'Budgeting Expert',
            message: 'Recommended 50-30-20 allocation with seasonal adjustments for Q4.',
            timestamp: new Date(),
            confidence: 0.94
          },
          {
            agent: 'Insight Compiler',
            message: 'Generated 3 high-impact insights with actionable recommendations.',
            timestamp: new Date(),
            confidence: 0.89
          }
        ]
      };
      
      setReportData(mockReport);
      setAppState('dashboard');
    } catch (error) {
      console.error('Processing failed:', error);
      setAppState('landing');
    }
  };

  const handleBackToLanding = () => {
    setAppState('landing');
    setUploadedFile(null);
    setReportData(null);
  };

  return (
    <div className="min-h-screen">
      {appState === 'landing' && (
        <LandingPage onFileUpload={handleFileUpload} />
      )}
      
      {appState === 'loading' && (
        <LoadingScreen fileName={uploadedFile?.name || ''} />
      )}
      
      {appState === 'dashboard' && reportData && (
        <Dashboard 
          reportData={reportData} 
          onBack={handleBackToLanding}
        />
      )}
    </div>
  );
}
