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
      
      // Enhanced Mock report data with detailed insights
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
          'Healthcare': 2200,
          'Shopping': 1800,
          'Subscriptions': 950,
          'Others': 1500
        },
        topMerchants: [
          { name: 'Swiggy', amount: 6500, transactions: 24, change: 15, category: 'Food Delivery' },
          { name: 'BigBasket', amount: 5200, transactions: 8, change: -5, category: 'Groceries' },
          { name: 'BookMyShow', amount: 3200, transactions: 6, change: 22, category: 'Entertainment' },
          { name: 'Uber', amount: 2750, transactions: 12, change: 8, category: 'Travel' },
          { name: 'Zomato', amount: 2000, transactions: 15, change: -12, category: 'Food Delivery' },
          { name: 'Amazon', amount: 1800, transactions: 5, change: 18, category: 'Shopping' },
          { name: 'Netflix', amount: 650, transactions: 1, change: 0, category: 'Subscriptions' }
        ],
        insights: [
          {
            title: 'Food Delivery Dependency Alert',
            description: 'Your food delivery spending increased by 22% this month, representing 26% of total expenses',
            impact: 'high',
            tip: 'Consider meal prep 3 days/week to reduce delivery costs by ₹3,000/month',
            category: 'spending_optimization',
            actionable: true,
            savingsOpportunity: 3000
          },
          {
            title: 'Weekend Spending Spikes',
            description: 'Weekend spending is 40% higher than weekdays, averaging ₹1,240 vs ₹890',
            impact: 'medium',
            tip: 'Set a weekend budget limit of ₹1,000 to control impulse spending',
            category: 'behavioral_pattern',
            actionable: true,
            savingsOpportunity: 1200
          },
          {
            title: 'Subscription Optimization',
            description: 'You have 6 active subscriptions totaling ₹950/month with 2 rarely used',
            impact: 'medium',
            tip: 'Cancel Spotify and Adobe subscriptions to save ₹650/month',
            category: 'subscription_audit',
            actionable: true,
            savingsOpportunity: 650
          },
          {
            title: 'Strong Savings Discipline',
            description: 'Your 57% savings rate is exceptional, well above the recommended 20%',
            impact: 'positive',
            tip: 'Consider investing additional ₹15,000 in equity funds for long-term growth',
            category: 'investment_opportunity',
            actionable: false,
            savingsOpportunity: 0
          },
          {
            title: 'Utility Cost Stability',
            description: 'Utility payments remain consistent with seasonal patterns, showing good control',
            impact: 'neutral',
            tip: 'Your essential spending is well-managed and predictable',
            category: 'expense_control',
            actionable: false,
            savingsOpportunity: 0
          }
        ],
        budgetRecommendations: {
          essentials: { recommended: 37500, current: 28500, status: 'excellent', variance: -24 },
          discretionary: { recommended: 22500, current: 15950, status: 'good', variance: -29 },
          savings: { recommended: 15000, current: 30000, status: 'outstanding', variance: 100 }
        },
        spendingPatterns: {
          weekdayAverage: 890,
          weekendAverage: 1240,
          peakSpendingDay: 'Saturday',
          mostActiveCategory: 'Food Delivery',
          recurringTransactions: 12,
          impulseSpending: 2800
        },
        financialHealth: {
          creditScoreImpact: 'Positive',
          debtToIncome: 12.5,
          emergencyFundMonths: 8.2,
          riskLevel: 'Low',
          diversificationScore: 85
        },
        agentTimeline: [
          {
            agent: 'Profile Builder',
            message: 'Analyzed 156 transactions across 12 categories. Identified 4 recurring payment patterns and mapped spending personality.',
            timestamp: new Date(),
            confidence: 0.92,
            processingTime: 2.3,
            insights: ['High weekend spending', 'Food delivery dependency', 'Strong savings habit']
          },
          {
            agent: 'Trend Analyzer',
            message: 'Detected 22% increase in food delivery spend. Weekend spending spikes noted with correlation to social activities.',
            timestamp: new Date(),
            confidence: 0.87,
            processingTime: 1.8,
            insights: ['Monthly trend analysis', 'Seasonal adjustment factors', 'Anomaly detection']
          },
          {
            agent: 'Budgeting Expert',
            message: 'Recommended optimized 50-30-20 allocation with Q4 seasonal adjustments. Identified ₹4,850 monthly savings opportunity.',
            timestamp: new Date(),
            confidence: 0.94,
            processingTime: 3.1,
            insights: ['Budget optimization', 'Savings maximization', 'Investment recommendations']
          },
          {
            agent: 'Insight Compiler',
            message: 'Generated 5 high-impact insights with actionable recommendations. Total potential savings: ₹4,850/month.',
            timestamp: new Date(),
            confidence: 0.89,
            processingTime: 1.5,
            insights: ['Comprehensive analysis', 'Action prioritization', 'Financial goal alignment']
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
