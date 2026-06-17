import React, { useState, useEffect } from "react";

/**
 * History Component
 *
 * Displays the authenticated user's calculation history.
 * On component mount, it fetches calculation records from
 * the backend API and renders them in a list format.
 *
 * Features:
 * - Fetches calculation history from the backend
 * - Displays previous calculations and results
 * - Handles empty history state
 * - Uses React hooks for state management and side effects
 */
const History = () => {
  // Stores the user's calculation history.
  const [history, setHistory] = useState([]);

  /**
   * Retrieves the user's calculation history from the backend API
   * and updates the history state.
   */
  const fetchHistory = async () => {
    try {
      const res = await fetch(
        "http://localhost:8000/api/calculator/history",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await res.json();
      setHistory(data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  /**
   * Fetch calculation history when the component
   * is first rendered.
   */
  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-2xl p-6">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Calculation History
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Your previous calculations are shown below.
        </p>

        {/* Empty State */}
        {history.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No history found 😶
          </div>
        ) : (
          <ul className="space-y-3">
            {history.map((entry) => (
              <li
                key={entry._id}
                className="flex justify-between items-center bg-gray-700 p-4 rounded-lg hover:bg-gray-600 transition"
              >
                {/* Calculation Expression */}
                <span className="text-lg font-medium">
                  {entry.num1}{" "}
                  <span className="text-yellow-400 font-bold">
                    {entry.operation}
                  </span>{" "}
                  {entry.num2}
                </span>

                {/* Calculation Result */}
                <span className="text-green-400 font-bold text-lg">
                  = {entry.result}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default History;