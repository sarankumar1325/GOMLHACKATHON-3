import json
from typing import Dict, Any, List
from datetime import datetime
from ..utils.groq_client import groq_client
from ..models.transaction import TransactionBatch
from ..models.report import ProfileSummary, AgentMessage

class ProfileBuilderAgent:
    def __init__(self):
        self.agent_name = "Profile Builder"
        
    async def analyze_profile(self, transactions: TransactionBatch) -> Dict[str, Any]:
        """Analyze user profile from transaction data"""
        
        system_prompt = """
        You are the Profile Builder agent in a multi-agent UPI finance analysis system. 
        Your role is to analyze UPI transaction data and create a comprehensive user spending profile.
        
        Focus on:
        1. Recurring payment patterns (subscriptions, bills, regular merchants)
        2. Category preferences and spending distribution
        3. Transaction frequency patterns (daily, weekly, monthly)
        4. Average transaction amounts per category
        5. Seasonal or time-based patterns
        
        Provide structured analysis in JSON format with clear insights about user behavior.
        Be analytical and data-driven in your assessment.
        """
        
        # Prepare transaction data summary
        transaction_summary = self._prepare_transaction_summary(transactions)
        
        user_prompt = f"""
        Analyze the following UPI transaction data and create a comprehensive user profile:
        
        Transaction Summary:
        - Total Transactions: {transactions.total_count}
        - Date Range: {transactions.date_range_start} to {transactions.date_range_end}
        - Total Debit: ₹{transactions.total_debit:,.2f}
        - Total Credit: ₹{transactions.total_credit:,.2f}
        - Net Flow: ₹{transactions.net_flow:,.2f}
        
        Transaction Details:
        {transaction_summary}
        
        Please provide analysis in this JSON structure:
        {{
            "recurring_patterns": {{"merchant_name": frequency_count}},
            "category_preferences": {{"category": total_amount}},
            "spending_frequency": {{"weekday/weekend": count}},
            "average_transaction_amount": float,
            "key_insights": ["insight1", "insight2", "insight3"],
            "spending_behavior": "description of overall behavior",
            "seasonal_patterns": ["pattern1", "pattern2"]
        }}
        """
        
        start_time = datetime.now()
        response = await groq_client.generate_structured_response(
            system_prompt, 
            user_prompt
        )
        processing_time = (datetime.now() - start_time).total_seconds()
        
        try:
            # Parse JSON response
            profile_data = json.loads(response)
            
            # Create agent message
            message = AgentMessage(
                agent_name=self.agent_name,
                message_type="analysis",
                content=f"Analyzed {transactions.total_count} transactions. Identified {len(profile_data.get('recurring_patterns', {}))} recurring patterns across {len(profile_data.get('category_preferences', {}))} categories.",
                timestamp=datetime.now(),
                processing_time=processing_time,
                confidence_score=0.85
            )
            
            return {
                "profile_data": profile_data,
                "agent_message": message,
                "processing_time": processing_time
            }
            
        except json.JSONDecodeError:
            # Fallback if JSON parsing fails
            fallback_profile = self._create_fallback_profile(transactions)
            message = AgentMessage(
                agent_name=self.agent_name,
                message_type="analysis",
                content=f"Analyzed {transactions.total_count} transactions using fallback analysis.",
                timestamp=datetime.now(),
                processing_time=processing_time,
                confidence_score=0.65
            )
            
            return {
                "profile_data": fallback_profile,
                "agent_message": message,
                "processing_time": processing_time
            }
    
    def _prepare_transaction_summary(self, transactions: TransactionBatch) -> str:
        """Prepare transaction data summary for analysis"""
        summary_lines = []
        
        # Group by category
        category_summary = {}
        merchant_summary = {}
        
        for txn in transactions.transactions:
            category = txn.category
            merchant = txn.merchant_name
            
            if category not in category_summary:
                category_summary[category] = {"count": 0, "amount": 0}
            category_summary[category]["count"] += 1
            category_summary[category]["amount"] += abs(txn.amount)
            
            if merchant not in merchant_summary:
                merchant_summary[merchant] = {"count": 0, "amount": 0}
            merchant_summary[merchant]["count"] += 1
            merchant_summary[merchant]["amount"] += abs(txn.amount)
        
        # Format summary
        summary_lines.append("Category Breakdown:")
        for category, data in category_summary.items():
            summary_lines.append(f"  {category}: {data['count']} transactions, ₹{data['amount']:,.2f}")
        
        summary_lines.append("\nTop Merchants:")
        top_merchants = sorted(merchant_summary.items(), key=lambda x: x[1]["amount"], reverse=True)[:10]
        for merchant, data in top_merchants:
            summary_lines.append(f"  {merchant}: {data['count']} transactions, ₹{data['amount']:,.2f}")
        
        return "\n".join(summary_lines)
    
    def _create_fallback_profile(self, transactions: TransactionBatch) -> Dict[str, Any]:
        """Create fallback profile if AI analysis fails"""
        category_amounts = {}
        merchant_counts = {}
        
        for txn in transactions.transactions:
            category = txn.category
            merchant = txn.merchant_name
            
            if category not in category_amounts:
                category_amounts[category] = 0
            category_amounts[category] += abs(txn.amount)
            
            if merchant not in merchant_counts:
                merchant_counts[merchant] = 0
            merchant_counts[merchant] += 1
        
        avg_amount = transactions.total_debit / transactions.total_count if transactions.total_count > 0 else 0
        
        return {
            "recurring_patterns": {k: v for k, v in merchant_counts.items() if v > 1},
            "category_preferences": category_amounts,
            "spending_frequency": {"weekday": transactions.total_count},
            "average_transaction_amount": avg_amount,
            "key_insights": ["Profile built from transaction analysis"],
            "spending_behavior": "Regular spending patterns observed",
            "seasonal_patterns": ["Monthly spending cycle"]
        }