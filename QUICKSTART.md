# 🚀 Quick Start Guide

## 5-Minute Setup

### Step 1: Backend Setup (2 min)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Create `.env` file:
```bash
DB_HOST=localhost
DB_NAME=olist_db
DB_USER=readonly_user
DB_PASSWORD=your_password
OPENAI_API_KEY=sk-your-key-here
LLM_MODEL=gpt-4
```

### Step 2: Database Setup (2 min)
```bash
# Create database
createdb olist_db

# Create read-only user
psql olist_db << EOF
CREATE USER readonly_user WITH PASSWORD 'your_password';
GRANT CONNECT ON DATABASE olist_db TO readonly_user;
GRANT USAGE ON SCHEMA public TO readonly_user;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO readonly_user;
EOF

# Load data (place CSV files in data/ folder first)
python scripts/load_data.py
```

### Step 3: Frontend Setup (1 min)
```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8000" > .env
```

### Step 4: Run Application

**Terminal 1:**
```bash
cd backend
uvicorn main:app --reload
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

Open: http://localhost:5173

## 🎉 You're Ready!

Try these queries:
- "Show me all orders"
- "What is the average order value?"
- "List top 5 product categories"

## 🐛 Troubleshooting

**Backend won't start?**
```bash
pip list | grep fastapi
psql -U readonly_user -d olist_db
```

**Frontend CORS error?**
- Check backend is on port 8000
- Restart both servers

**Database connection failed?**
```bash
pg_isready
psql -U readonly_user -d olist_db -c "SELECT 1"
```

## 📖 Next Steps

- Read README.md for full documentation
- Check ARCHITECTURE.md for system design
- Customize frontend in src/App.jsx