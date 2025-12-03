# backend/test_connection.py
from backend.database import get_connection

def test_customers_rows():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT COUNT(*) AS total FROM customers;")
    row = cur.fetchone()
    print(f"✅ Total rows in customers: {row['total']}")
    cur.close()
    conn.close()

if __name__ == "__main__":
    test_customers_rows()
