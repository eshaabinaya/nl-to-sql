# Natural Language to SQL Query Builder

AI-powered Business Analytics Tool for Olist E-commerce Platform

## 🎯 Overview

Transform natural language questions into SQL queries automatically. Built for non-technical users to explore data without SQL knowledge.

## ✨ Features

- 🗣️ Natural language query processing
- 🤖 Multiple LLM support (OpenAI, Claude, Gemini)
- 🔒 Secure with SQL injection prevention
- 📊 Beautiful data visualization
- 📝 Query history tracking
- 🗄️ Database schema explorer

## 🚀 Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL 15+
- OpenAI/Claude/Gemini API Key

### Installation

1. **Clone repository**
```bash
git clone <your-repo-url>
cd nl-sql-query-builder
```

2. **Setup Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your credentials
```

3. **Setup Database**
```bash
createdb olist_db
# Download Olist dataset from Kaggle
# Place CSV files in data/ folder
python scripts/load_data.py
```

4. **Setup Frontend**
```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
```

### Run Application

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Visit: http://localhost:5173

## 📝 Example Queries

- "Show me all orders"
- "What is the average order value?"
- "List top 10 product categories by sales"
- "Find customers from São Paulo"
- "Compare monthly revenue for 2017 vs 2018"

## 🏗️ Tech Stack

**Backend:** FastAPI, PostgreSQL, LiteLLM  
**Frontend:** React, Tailwind CSS, Vite  
**AI:** OpenAI GPT-4 / Anthropic Claude / Google Gemini

## 📚 Documentation

- See `QUICKSTART.md` for detailed setup
- See `ARCHITECTURE.md` for system design

## 🔒 Security

- Read-only database access
- SQL injection prevention  
- Query validation
- Rate limiting
- Timeout protection

## 📄 License

MIT License

## 🙏 Acknowledgments

- Olist for the dataset
- FastAPI & React teams
- OpenAI/Anthropic for LLM APIs