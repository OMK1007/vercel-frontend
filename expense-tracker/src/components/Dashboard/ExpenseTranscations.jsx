import React from "react";
import { LuArrowRight } from "react-icons/lu";
import TranscationInfoCard from "../Cards/TranscationInfoCard";
import moment from "moment";

const ExpenseTranscations = ({ transcations, onSeeMore }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expenses</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {transcations?.slice(0, 5)?.map((expense) => (
          <TranscationInfoCard
            key={expense._id}
            title={expense.category}
            icon={expense.icon}
            date={moment(expense.date).format("MMM Do, YYYY")}
            amount={expense.amount}
            type="expense"
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseTranscations;
