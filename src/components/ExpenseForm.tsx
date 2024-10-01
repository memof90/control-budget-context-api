import "react-calendar/dist/Calendar.css";
import "react-date-picker/dist/DatePicker.css";
import { categories } from "../data/categories";
import { DraftExpense, Value } from "../types";
import { useBudget } from "../hooks/useBudget.hook";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import DatePicker from "react-date-picker";
import ErrorMessage from "./ErrorMessage";

const ExpenseForm = () => {
  const [expense, setExpense] = useState<DraftExpense>({
    amount: 0,
    expenseName: "",
    category: "",
    date: new Date(),
  });

  const [error, setError] = useState("");
  const [previousAmount, setPreviousAmount] = useState(0);
  const { state, dispatch, remainigBudget} = useBudget();

  useEffect(() => {
    if (state.editId) {
      const editingExpense = state.expense.filter(
        (currentExpense) => currentExpense.id === state.editId
      )[0];
      setExpense(editingExpense);
      setPreviousAmount(editingExpense.amount)
    }
  }, [state.editId, state.expense]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const isAmountField = ["amount"].includes(name);
    setExpense({
      ...expense,
      [name]: isAmountField ? +value : value,
    });
  };

  const handleChangeDate = (value: Value) => {
    setExpense({
      ...expense,
      date: value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Valid
    if (Object.values(expense).includes("")) {
      setError("All Fileds mandatory!");
      return;
    }

    // Valid not passed to limit budget 
    if ((expense.amount - previousAmount) > remainigBudget) {
      setError("This expense exceed limit!");
      return;
    }

    // Add new expenses or ipdated expenses

    if (state.editId) {
      dispatch({
        type: "update-expense",
        payload: { expense: { id: state.editId, ...expense } },
      });
    } else {
      dispatch({ type: "add-expense", payload: { expense } });
    }

    // restar State
    setExpense({
      amount: 0,
      expenseName: "",
      category: "",
      date: new Date(),
    });
    setPreviousAmount(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2">
       {state.editId ? 'Save Expense' : 'New Expenses'}
      </legend>

      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="flex flex-col gap-2 mt-5">
        <label htmlFor="expenseName" className="text-xl">
          Name Expense:
        </label>
        <input
          type="text"
          id="expenseName"
          placeholder="Add name to expense"
          className="bg-slate-100 p-2"
          name="expenseName"
          value={expense.expenseName}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2 mt-5">
        <label htmlFor="amount" className="text-xl">
          Amount:
        </label>
        <input
          type="number"
          id="amount"
          placeholder="Add name to Amount of expense: ej. $300"
          className="bg-slate-100 p-2"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2 mt-5">
        <label htmlFor="category" className="text-xl">
          Category:
        </label>
        <select
          id="category"
          className="bg-slate-100 p-2"
          name="category"
          value={expense.category}
          onChange={handleChange}
        >
          <option value="">-- Select --</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2 mt-5">
        <label htmlFor="amount" className="text-xl">
          Date Expense:
        </label>
        <div>
          <DatePicker
            className="bg-slate-100 border-0 p-2"
            value={expense.date}
            onChange={handleChangeDate}
          />
        </div>
      </div>
      <input
        type="submit"
        className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg mt-5"
        value={state.editId ? "save Expenses" : "Register Expenses"}
      />
    </form>
  );
};

export default ExpenseForm;
