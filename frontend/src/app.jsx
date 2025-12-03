import React, { useState } from 'react';
import { Send, History, Database, AlertCircle, CheckCircle, Loader, X, Eye, EyeOff } from 'lucide-react';

const App = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showSchema, setShowSchema] = useState(false);
  const [showSQL, setShowSQL] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL; // http://localhost:8000

  const sampleQueries = [
    "Show me all orders",
    "How many customers do we have?",
    "What is the average order value?",
    "Show total sales by product category",
    "List top 5 most expensive orders"
  ];

  const schema = {
    customers: ['customer_id', 'customer_unique_id', 'customer_city', 'customer_state'],
    orders: ['order_id', 'customer_id', 'order_status', 'order_purchase_timestamp'],
    order_items: ['order_id', 'product_id', 'seller_id', 'price', 'freight_value'],
    products: ['product_id', 'product_category_name'],
    order_reviews: ['order_id', 'review_score'],
    order_payments: ['order_id', 'payment_type', 'payment_value'],
    sellers: ['seller_id', 'seller_city', 'seller_state']
  };

  // 🔥 FINAL FIXED VERSION — NL → SQL → DB
  const handleSubmit = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      // 1️⃣ FIRST CALL → NL to SQL
      const sqlResponse = await fetch(`${API_URL}/nl-to-sql`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: query })
      });

      const sqlData = await sqlResponse.json();

      if (!sqlResponse.ok || !sqlData.sql) {
        throw new Error(sqlData.error || "Failed to generate SQL");
      }

      const generatedSQL = sqlData.sql;

      // 2️⃣ SECOND CALL → RUN SQL
      const dbResponse = await fetch(`${API_URL}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sql: generatedSQL })
      });

      const dbData = await dbResponse.json();

      if (!dbResponse.ok || dbData.error) {
        throw new Error(dbData.error || "Failed to execute SQL");
      }

      setResults({
        generated_sql: generatedSQL,
        results: dbData.rows,
        execution_time: "N/A"
      });

      // History Save
      const newHistoryItem = {
        id: Date.now(),
        query,
        sql: generatedSQL,
        timestamp: new Date().toLocaleString(),
        rowCount: dbData.rows?.length || 0
      };

      setHistory(prev => [newHistoryItem, ...prev].slice(0, 10));

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const loadHistoryQuery = (item) => {
    setQuery(item.query);
    setShowHistory(false);
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      
      {/* HEADER */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Olist Analytics</h1>
              <p className="text-sm text-gray-500">Natural Language SQL Query Builder</p>
            </div>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">History ({history.length})</span>
            </button>

            <button
              onClick={() => setShowSchema(!showSchema)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg"
            >
              <Database className="w-4 h-4" />
              <span className="text-sm font-medium">Schema</span>
            </button>
          </div>

        </div>
      </header>


      {/* MAIN BODY */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* INPUT */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ask a question about your data
          </label>

          <div className="flex space-x-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., Show me total sales by product category"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />

            <button
              onClick={handleSubmit}
              disabled={loading || !query.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg flex items-center space-x-2"
            >
              {loading ? <Loader className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              <span>{loading ? "Processing..." : "Submit"}</span>
            </button>
          </div>

          {/* SAMPLE QUERIES */}
          <div className="mt-3">
            <p className="text-xs text-gray-500 mb-2">Try these examples:</p>
            <div className="flex flex-wrap gap-2">
              {sampleQueries.map((sq, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(sq)}
                  className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full"
                >
                  {sq}
                </button>
              ))}
            </div>
          </div>
        </div>


        {/* ERROR */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 mb-6 rounded-lg flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <div>
              <h3 className="font-medium text-red-800">Error</h3>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}


        {/* RESULTS */}
        {results && (
          <div className="space-y-6">

            {/* GENERATED SQL */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Generated SQL</span>
                </h2>

                <button
                  onClick={() => setShowSQL(!showSQL)}
                  className="text-sm text-gray-500 flex items-center space-x-1"
                >
                  {showSQL ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <span>{showSQL ? "Hide" : "Show"}</span>
                </button>
              </div>

              {showSQL && (
                <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm font-mono">
                  {results.generated_sql}
                </pre>
              )}
            </div>


            {/* TABLE RESULTS */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Results ({results.results?.length || 0} rows)
              </h2>

              {results.results?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        {Object.keys(results.results[0]).map((col) => (
                          <th key={col} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {results.results.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          {Object.values(row).map((val, vIdx) => (
                            <td key={vIdx} className="px-6 py-4 text-sm">{val ?? "-"}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10 text-gray-500">No results found</div>
              )}
            </div>

          </div>
        )}

      </main>

    </div>
  );
};

export default App;
