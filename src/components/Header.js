import React from "react";

const Header = ({ expenses }) => {
  const total = expenses.reduce((acc, expense) => acc + Number(expense.amount), 0);

  return (
    <header>
      <h1>Budget App</h1>
      <h2>Total Spent: ${total}</h2>
    </header>
  );
};

export default Header;
