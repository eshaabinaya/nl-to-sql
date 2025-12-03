import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def convert_to_sql(question):
    prompt = f"""
You are an expert SQL generator for a PostgreSQL database.

Your job is to convert natural language into accurate SQL using ONLY the tables and columns listed below.

### DATABASE SCHEMA ###

TABLE customers(
    customer_id,
    customer_unique_id,
    customer_zip_code_prefix,
    customer_city,
    customer_state
)

TABLE orders(
    order_id,
    customer_id,
    order_status,
    order_purchase_timestamp
)

TABLE order_items(
    order_id,
    product_id,
    seller_id,
    price,
    freight_value
)

TABLE products(
    product_id,
    product_category_name
)

TABLE order_reviews(
    order_id,
    review_score
)

TABLE order_payments(
    order_id,
    payment_type,
    payment_value
)

TABLE sellers(
    seller_id,
    seller_city,
    seller_state
)

### SQL RULES YOU MUST FOLLOW ###
- Return ONLY SQL. NEVER explain.
- Do NOT add text outside SQL.
- Use valid PostgreSQL.
- Use correct table joins when needed (based on common keys like order_id, customer_id, seller_id, product_id).
- Use COUNT(), SUM(), AVG() for aggregation questions.
- If user says “show”, “list”, “get” → return SELECT query.
- If user doesn't specify a limit, use LIMIT 50.
- If user asks for top / highest / lowest → use ORDER BY.
- NEVER make up new tables or columns.

### USER QUESTION ###
{question}

### NOW RETURN ONLY THE SQL ###
"""

    try:
        response = client.responses.create(
            model="gpt-4.1-mini",
            input=prompt
        )

        sql = response.output_text.strip()
        return sql

    except Exception as e:
        print("LLM ERROR:", e)
        return "SELECT 'LLM_ERROR' ;"
