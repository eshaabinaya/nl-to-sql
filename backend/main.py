from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection
from llm import convert_to_sql

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "Backend is running"}

# -----------------------------
#   RUN RAW SQL QUERY
# -----------------------------
@app.post("/query")
def run_sql(payload: dict):
    sql = payload.get("sql")

    if not sql:
        return {"error": "SQL query missing"}

    unsafe_ops = ["insert", "update", "delete", "drop", "alter"]
    if sql.lower().startswith(tuple(unsafe_ops)):
        return {"error": "WRITE operations are not allowed"}

    try:
        conn = get_connection()
        cur = conn.cursor()
        cur.execute(sql)

        rows = cur.fetchall()
        cols = [desc[0] for desc in cur.description]

        formatted = [
            {cols[i]: row[i] for i in range(len(cols))}
            for row in rows
        ]

        cur.close()
        conn.close()

        return {
            "rows": formatted,
            "row_count": len(formatted)
        }

    except Exception as e:
        return {"error": str(e)}


# -----------------------------
#   NATURAL LANGUAGE → SQL
# -----------------------------
@app.post("/nl-to-sql")
def nl_to_sql(payload: dict):
    question = payload.get("question")

    if not question:
        return {"error": "question missing"}

    sql = convert_to_sql(question)
    return {"sql": sql}
