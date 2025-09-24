from pydantic import BaseModel, Field
from typing import List, Dict, Optional
from datetime import datetime
from enum import Enum

class BudgetCategory(str, Enum):
    ESSENTIALS = "essentials"
    DISCRETIONARY = "discretionary" 
    SAVINGS = "savings"

class TrendDirection(str, Enum):
    UP = "up"
    DOWN = "down"
    STABLE = "stable"

class ProfileSummary(BaseModel):
    user_id: str
    analysis_period: str
    recurring_patterns: Dict[str, int]
    category_preferences: Dict[str, float]
    spending_frequency: Dict[str, int]
    average_transaction_amount: float
    
class TrendAnalysis(BaseModel):
    category: str
    month_over_month_change: float
    direction: TrendDirection
    confidence_score: float
    contributing_merchants: List[str]
    notable_events: List[str]

class BudgetRecommendation(BaseModel):
    category: BudgetCategory
    recommended_amount: float
    current_spending: float
    variance_percentage: float
    rationale: str
    seasonality_factor: Optional[float] = None

class InsightCard(BaseModel):
    title: str
    description: str
    category: str
    impact_score: float
    actionable_tip: Optional[str] = None

class MerchantAnalysis(BaseModel):
    merchant_name: str
    total_spent: float
    transaction_count: int
    average_amount: float
    trend_vs_last_month: float
    category: str

class FinancialReport(BaseModel):
    report_id: str
    user_id: str
    generated_at: datetime
    analysis_period_start: datetime
    analysis_period_end: datetime
    
    # Summary metrics
    total_income: float
    total_expenses: float
    net_flow: float
    running_balance_delta: float
    
    # Category breakdown
    category_splits: Dict[str, float]
    category_percentages: Dict[str, float]
    
    # Top merchants
    top_merchants: List[MerchantAnalysis]
    
    # Trend analysis
    trends: List[TrendAnalysis]
    
    # Budget recommendations
    budget_recommendations: List[BudgetRecommendation]
    
    # AI insights
    insights: List[InsightCard]
    
    # Agent processing metadata
    profile_summary: ProfileSummary
    processing_duration: float
    confidence_score: float

class AgentMessage(BaseModel):
    agent_name: str
    message_type: str
    content: str
    timestamp: datetime
    confidence_score: Optional[float] = None
    processing_time: Optional[float] = None

class AgentTimeline(BaseModel):
    session_id: str
    messages: List[AgentMessage]
    total_processing_time: float
    final_output: FinancialReport