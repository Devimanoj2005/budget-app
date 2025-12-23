import React, { useState } from 'react';
import './ExpenseForm.css';

const ExpenseForm = ({ onSaveExpenseData }) => {
  const [enteredTitle, setEnteredTitle] = useState('');
  const [enteredAmount, setEnteredAmount] = useState('');
  const [enteredDate, setEnteredDate] = useState('');

  const submitHandler = (event) => {
    event.preventDefault();

    if (!enteredTitle || !enteredAmount || !enteredDate) return;

    const expenseData = {
      title: enteredTitle,
      amount: parseFloat(enteredAmount),
      date: new Date(enteredDate)
    };

    onSaveExpenseData(expenseData);

    setEnteredTitle('');
    setEnteredAmount('');
    setEnteredDate('');
  };

  return (
    <form onSubmit={submitHandler} className="expense-form">
      <input
        type="text"
        value={enteredTitle}
        onChange={(e) => setEnteredTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        type="number"
        value={enteredAmount}
        onChange={(e) => setEnteredAmount(e.target.value)}
        placeholder="Amount"
        step="0.01"
      />
      <input
        type="date"
        value={enteredDate}
        onChange={(e) => setEnteredDate(e.target.value)}
      />
      <button type="submit">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
