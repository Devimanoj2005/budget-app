import React from 'react';
import './ExpenseList.css';

const ExpenseList = ({ items }) => {
  if (items.length === 0) {
    return <h2 className="expense-list__fallback">No expenses found.</h2>;
  }

  return (
    <ul className="expense-list">
      {items.map((expense) => (
        <li key={expense.id} className="expense-list__item">
          <div>{expense.title}</div>
          <div>${expense.amount.toFixed(2)}</div>
          <div>{expense.date.toLocaleDateString()}</div>
        </li>
      ))}
    </ul>
  );
};

export default ExpenseList;
