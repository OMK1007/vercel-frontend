import React from "react";
import CustomPieChart from "../Charts/CustomPieChart";

const COLORS = ["#875CF5", "#FF6900", "#FA2C37", "#4f39f6"];

const RecentIncomeWithChart = ({ data, totalIncome }) => {
  // --- DEBUGGING LOGS ---
  console.log("1. DATA RECEIVED BY COMPONENT:", data);

  // Calculate chart data directly from props, no useEffect needed
  const chartData = (data || []).map((item) => ({
    name: item?.source,
    amount: item?.amount,
  }));

  console.log("2. DATA FORMATTED FOR CHART:", chartData);
  // --------------------

  return (
    <div className="card">
      <div className="flex items-center justify-between ">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div>

      <CustomPieChart
        data={chartData}
        label="Total Income"
        totalAmount={`$${totalIncome}`}
        showTextAnchor
        colors={COLORS}
      />
    </div>
  );
};

export default RecentIncomeWithChart;
