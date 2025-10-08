import { useState } from "react";
import { FaWallet, FaPlusCircle, FaMoneyBillWave, FaHistory, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const Wallet = () => {
  const [balance, setBalance] = useState(5000);
  const [transactions, setTransactions] = useState([
    { id: 1, type: "Deposit", amount: 2000, status: "Success", date: "2024-02-20" },
    { id: 2, type: "Withdrawal", amount: 1000, status: "Pending", date: "2024-02-18" },
    { id: 3, type: "Deposit", amount: 1500, status: "Failed", date: "2024-02-15" },
  ]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      className="max-w-screen-lg w-full mx-auto p-4 sm:p-6 bg-white shadow-xl rounded-lg border border-red-300 overflow-hidden"
    >
      {/* Wallet Header */}
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-red-500 flex items-center justify-center sm:justify-start">
        <FaWallet className="mr-2" /> My Wallet
      </h2>
      
      {/* Balance & Action Buttons */}
      <div className="bg-red-300 p-4 rounded-lg text-white flex flex-col sm:flex-row sm:justify-between items-center shadow-md">
        <div className="text-center sm:text-left">
          <p className="text-lg sm:text-xl">Current Balance</p>
          <h3 className="text-2xl sm:text-3xl font-bold">₹{balance}</h3>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-0">
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="bg-white text-red-500 px-4 py-2 rounded-md shadow-md flex items-center justify-center w-full sm:w-auto hover:bg-red-100 transition-all duration-300"
          >
            <FaPlusCircle className="mr-2" /> Add Money
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="bg-white text-red-500 px-4 py-2 rounded-md shadow-md flex items-center justify-center w-full sm:w-auto hover:bg-red-100 transition-all duration-300"
          >
            <FaMoneyBillWave className="mr-2" /> Withdraw
          </motion.button>
        </div>
      </div>

      {/* Transaction History */}
      <h3 className="text-lg sm:text-xl font-semibold mt-6 mb-2 flex items-center text-red-500">
        <FaHistory className="mr-2" /> Transaction History
      </h3>
      <div className="bg-gray-100 p-4 rounded-lg shadow-md">
        {transactions.length > 0 ? (
          <ul>
            {transactions.map((tx) => (
              <motion.li 
                key={tx.id} 
                className="flex flex-wrap justify-between items-center p-3 border-b border-gray-300 text-sm sm:text-base"
                initial={{ x: -20, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                transition={{ duration: 0.5 }}
              >
                <span>{tx.type} - ₹{tx.amount}</span>
                <span className={`font-semibold ${tx.status === "Success" ? "text-green-600" : tx.status === "Pending" ? "text-yellow-500" : "text-red-500"}`}>
                  {tx.status}
                </span>
                <span className="text-gray-500">{tx.date}</span>
              </motion.li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500">No transactions found.</p>
        )}
      </div>

      {/* View More Button */}
      <div className="mt-6 text-center">
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="bg-red-300 text-white px-6 py-3 rounded-md shadow-md flex items-center justify-center hover:bg-red-400 transition-all duration-300 w-full sm:w-auto"
        >
          View More <FaArrowRight className="ml-2" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Wallet;
