import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

/**
 * Calculator Component
 *
 * Serves as the main calculator interface of the application.
 * It allows authenticated users to:
 * - Enter two numbers
 * - Select a mathematical operation
 * - Submit calculations to the backend
 * - View the calculated result
 * - Clear input fields and results
 * - Navigate to the calculation history page
 *
 * The component communicates with the backend API to perform
 * calculations and relies on authentication cookies to identify
 * the currently logged-in user.
 */


const Calculator = () => {
  const [num1, setNum1] = useState(""); //Takes the Number 1 input from the user and stores 
  // it in the state variable num1. The initial value is an empty string.
  const [num2, setNum2] = useState(""); //Takes the Number 2 input from the user and stores 
  // it in the state variable num2.
  const [operation, setOperation] = useState(""); //Stores the selected operation (e.g., +, -, *, /)
  //  in the state variable operation.
  const [result, setResult] = useState(""); //Stores the result of the calculation in the 
  // state variable result.
  
  const navigate = useNavigate();
  const handleCalculate = async () => {
    try {
      // Makes a POST request to the backend API to perform the calculation. The request body
      //  includes num1, num2, and the selected operation. The withCredentials option is set to true
      //  to include the loginToken cookie for authentication.
      const res = await axios.post(
        "http://localhost:8000/api/calculator",
        {
          num1: Number(num1),
          num2: Number(num2),
          operation,
        },
        {
          withCredentials: true, //  IMPORTANT (sends loginToken cookie)
        }
      );

      setResult(res.data.result); // Updates the result state variable with the result returned from the backend API.
    } catch (err) {
      console.error(err.response?.data || err.message);
      setResult("Unauthorized / Error");
    }
  };
  // Clears the input fields, selected operation, and result by resetting the respective
  //  state variables to their initial values.
  const handleClear = () => {
    setNum1("");
    setNum2("");
    setOperation("");
    setResult("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">

      <h1 className="text-3xl font-bold mb-6">Calculator</h1>

      <div className="bg-gray-800 p-6 rounded-2xl w-full max-w-sm flex flex-col gap-4">

        {/* Inputs */}
        <input
          type="number"
          placeholder="Num 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="p-2 rounded bg-gray-700"
        />

        <input
          type="number"
          placeholder="Num 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="p-2 rounded bg-gray-700"
        />

        {/* Operations */}
        <div className="flex gap-2 justify-between">
          <button onClick={() => setOperation("+")} className="bg-white text-black w-1/4 rounded">+</button>
          <button onClick={() => setOperation("-")} className="bg-white text-black w-1/4 rounded">-</button>
          <button onClick={() => setOperation("*")} className="bg-white text-black w-1/4 rounded">*</button>
          <button onClick={() => setOperation("/")} className="bg-white text-black w-1/4 rounded">/</button>
        </div>

        <p className="text-center text-gray-300">
          Operation: {operation || "None"}
        </p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleCalculate}
            className="bg-green-500 w-1/2 p-2 rounded font-bold"
          >
            Calculate
          </button>

          <button
            onClick={handleClear}
            className="bg-red-500 w-1/2 p-2 rounded font-bold"
          >
            Clear
          </button>
        </div>

        {/* Result */}
        <h2 className="text-center text-xl">
          Result: {result}
        </h2>
        <button onClick={() => navigate("/history")} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all duration-300 font-semibold">
            Fetch History
        </button>
      </div>
    </div>
  );
};

export default Calculator;