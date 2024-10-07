import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget.hook"
import ExpenseDetail from "./ExpenseDetail";

const ExpenseList = () => {

    const { state } = useBudget();

    const isEmpty = useMemo(() => state.expense.length === 0, [state.expense]);
    console.log(isEmpty)

  return (
    <div className="mt-10 bg-white shadow-lg rounded-lg p-10">
      {isEmpty ? <p className="text-gray-600 text-2xl font-bold">Not have expenses</p> : (
        <>
            <p className="text-gray-600 text-2xl font-bold my-5">Expenses List</p>
            {state.expense.map( expense => (
                <ExpenseDetail 
                    key={expense.id}
                    expense={expense}
                />
            ))}
        </>
      )}
    </div>
  )
}

export default ExpenseList
