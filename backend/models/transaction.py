from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

class TransactionType(str, Enum):
    UPI_PAYMENT = "UPI_PAYMENT"
    UPI_COLLECT = "UPI_COLLECT"
    UPI_REFUND = "UPI_REFUND"
    UPI_MANDATE = "UPI_MANDATE"

class Direction(str, Enum):
    DEBIT = "debit"
    CREDIT = "credit"

class Status(str, Enum):
    SUCCESS = "SUCCESS"
    FAILED = "FAILED"
    PENDING = "PENDING"

class Category(str, Enum):
    GROCERIES = "groceries"
    UTILITIES = "utilities" 
    RECHARGE = "recharge"
    TRAVEL = "travel"
    FOOD_DELIVERY = "food_delivery"
    ENTERTAINMENT = "entertainment"
    SHOPPING = "shopping"
    HEALTHCARE = "healthcare"
    EDUCATION = "education"
    INVESTMENT = "investment"
    TRANSFER = "transfer"
    OTHER = "other"

class UPITransaction(BaseModel):
    txn_id: str = Field(..., description="Unique transaction identifier")
    utr: str = Field(..., description="UPI Transaction Reference")
    user_id: str = Field(..., description="User identifier")
    merchant_name: str = Field(..., description="Transaction merchant")
    transaction_type: TransactionType = Field(..., description="Type of UPI transaction")
    category: Category = Field(..., description="Spending category")
    amount: float = Field(..., description="Transaction amount")
    currency: str = Field(default="INR", description="Currency code")
    direction: Direction = Field(..., description="Transaction direction")
    status: Status = Field(..., description="Transaction status")
    timestamp: datetime = Field(..., description="Transaction timestamp")
    device_id: Optional[str] = Field(None, description="Device identifier")
    city: Optional[str] = Field(None, description="Transaction location city")
    lat: Optional[float] = Field(None, description="Latitude coordinate")
    lon: Optional[float] = Field(None, description="Longitude coordinate")
    is_recurring: bool = Field(default=False, description="Is this a recurring transaction")
    running_balance: Optional[float] = Field(None, description="Account balance after transaction")
    note: Optional[str] = Field(None, description="Transaction note")

class TransactionBatch(BaseModel):
    transactions: List[UPITransaction]
    total_count: int
    date_range_start: datetime
    date_range_end: datetime
    total_debit: float
    total_credit: float
    net_flow: float

class AnomalyFlag(BaseModel):
    transaction_id: str
    flag_type: str
    severity: str
    message: str
    confidence_score: float

class ProcessingResult(BaseModel):
    batch: TransactionBatch
    anomalies: List[AnomalyFlag]
    schema_confidence: float
    processing_timestamp: datetime