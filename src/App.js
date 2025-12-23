import React, { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => [
      ...prevExpenses,
      { ...expense, id: Math.random().toString() },
    ]);
  };

  // Calculate total expense
  const totalExpense = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  return (
    <div className="App">
      <h1>Budget App</h1>
      <ExpenseForm onSaveExpenseData={addExpenseHandler} />
      <ExpenseList items={expenses} />
      <h2 className="total-expense">Total Expense: ${totalExpense.toFixed(2)}</h2>
    </div>
  );
}

export default App;
