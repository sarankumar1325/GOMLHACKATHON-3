# Multi-Agent Personalized Financial Insights and Budgeting Advisor

A futuristic, data-driven, premium dashboard for autonomous UPI finance insights powered by multi-agent AI system.

## Overview

An autonomous UPI finance copilot that ingests CSV/XLSX transactions and outputs personalized monthly budgeting and insights reports. The system uses multiple AI agents orchestrated by LangGraph to provide comprehensive financial analysis.

## Features

### Core Functionality
- **Multi-Agent System**: Profile Builder, Trend Analyzer, Budgeting Expert, and Insight Compiler
- **UPI Transaction Processing**: CSV/XLSX ingestion with schema inference
- **Personalized Reports**: Single-page consolidated financial insights
- **Anomaly Detection**: Automatic flagging of unusual transactions
- **Budget Recommendations**: AI-powered spending allocation suggestions

### User Interface
- **Neumorphism Design**: Soft extruded elements with dual shadows
- **Dark Mode**: Cosmic gradients with neon accents
- **Responsive Design**: Desktop-first with tablet compatibility
- **Cinematic Animations**: Smooth transitions and glow effects

### Technical Stack
- **Backend**: Python with LangGraph framework
- **AI Model**: Groq OpenAI GPT-OSS-20B
- **Frontend**: React/Next.js with TypeScript
- **Data Processing**: Pandas for CSV/XLSX handling
- **Export**: PDF report generation

## Project Structure

```
UPI-Finance-Copilot/
├── backend/
│   ├── agents/
│   ├── data/
│   ├── models/
│   ├── utils/
│   └── main.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   └── public/
└── docs/
```

## Data Model

### UPI Transaction Schema
- `txn_id`: Unique transaction identifier
- `utr`: UPI Transaction Reference
- `user_id`: User identifier
- `merchant_name`: Transaction merchant
- `transaction_type`: Type of transaction
- `category`: Spending category
- `amount`: Transaction amount
- `currency`: Currency (INR)
- `direction`: debit/credit
- `status`: Transaction status
- `timestamp`: YYYY-MM-DD HH:MM:SS
- `device_id`: Device identifier
- `city`: Transaction location
- `lat`, `lon`: GPS coordinates
- `is_recurring`: Boolean for recurring transactions
- `running_balance`: Account balance after transaction
- `note`: Transaction note

## Multi-Agent System

### Agent Roles
1. **Profile Builder**: Summarizes categories and recurring patterns
2. **Trend Analyzer**: Detects spikes and negotiates relabels
3. **Budgeting Expert**: Allocates budget and checks seasonality
4. **Insight Compiler**: Outputs polished consolidated report

### Processing Flow
Controller → Profile Builder → Trend Analyzer → Budgeting Expert → Insight Compiler → Report

## Design System

### Neumorphism Theme
- **Background**: #e0e5ec
- **Light Shadow**: inset -5px -5px 10px #ffffff
- **Dark Shadow**: inset 5px 5px 10px #a3b1c6
- **Elevation**: Subtle depth differences
- **Elements**: Soft extruded appearance

### Color Palette
- **Background**: Near-black with deep blue-violet gradient
- **Primary**: Electric green/aqua highlights
- **Data**: Cool grays with categorical accents
- **Warning**: Magenta/orange glow chips

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd UPI-Finance-Copilot
```

2. Setup backend
```bash
cd backend
pip install -r requirements.txt
```

3. Setup frontend
```bash
cd frontend
npm install
```

### Environment Variables

1. Copy the example environment file:
```bash
cp backend/.env.example backend/.env
```

2. Add your Groq API key to `backend/.env`:
```env
GROQ_API_KEY=your_actual_groq_api_key_here
```

**Get your Groq API key from: https://console.groq.com/keys**

### Running the Application

1. Start backend server
```bash
cd backend
python main.py
```

2. Start frontend development server
```bash
cd frontend
npm run dev
```

## Usage

1. **Upload Data**: Drag and drop UPI CSV/XLSX files
2. **Schema Preview**: Review inferred data structure
3. **Generate Report**: Let AI agents process your transactions
4. **Review Insights**: Analyze personalized financial report
5. **Export**: Download PDF report

## Privacy & Security

- Local processing only
- No data shared externally
- Single-output per run
- Secure API key management

## Demo Features

- Sample UPI transaction dataset
- Demo mode toggle
- Realistic merchant categories
- Mock agent processing visualization

## License

MIT License - see LICENSE file for details

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request