import moment from "moment";

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const getInitials = (name) => {
  if (!name) return "";

  const words = name.split(" ");
  let initials = "";

  for (let i = 0; i < Math.min(words.length, 2); i++){
    initials += words[i][0];
  }

  return initials.toUpperCase();
}

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

export const prepareExpenseBarChartData = (data = []) => {
  // Return early if there's no data to avoid errors
  if (!data) {
    return [];
  }

  const charData = data.map((item) => {
    // Create a Date object from the item's date
    const date = new Date(item?.date);
    
    // Format the date to a short month name (e.g., "Jan", "Sep")
    const month = date.toLocaleString('default', { month: 'short' });

    // Return an object that INCLUDES the month
    return {
      month: month,
      category: item?.category,
      amount: item?.amount,
    };
  });

  return charData;
};


export const prepareIncomeBarChartData = ( data = []) => {
  // ✅ FIX: Add a check to ensure data is an array
  if (!Array.isArray(data)) {
    return []; // Return an empty array if data is not valid
  }

  const sortedData = [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: item?.amount,
    source: item?.source,
  }));

  return chartData;
};

export const prepareExpenseLineChartData = (data = []) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format("Do MMM"),
    amount: item?.amount,
    category: item?.category,
  }));

  return chartData;
}