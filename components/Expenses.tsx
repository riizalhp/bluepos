
import React from 'react';
import { ExpenseList } from './expenses/ExpenseList';
import { AddExpense } from './expenses/AddExpense';
import { ExpenseCategories } from './expenses/ExpenseCategories';
import { ImportExpenses } from './expenses/ImportExpenses';

interface ExpensesProps {
    view?: string;
}

const Expenses: React.FC<ExpensesProps> = ({ view }) => {
  if (view === 'add') return <AddExpense />;
  if (view === 'categories') return <ExpenseCategories />;
  if (view === 'import') return <ImportExpenses />;
  
  // Default List View
  return <ExpenseList />;
};

export default Expenses;
