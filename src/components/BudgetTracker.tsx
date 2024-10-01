import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget.hook"
import AmountDisplay from "./AmountDisplay"


const BudgetTracker = () => {

    const {state} = useBudget();

    const totalExepenses = useMemo(() => state.expense.reduce((total, expense) => expense.amount + total, 0),[state.expense]);

    const remainigBudget = state.budget - totalExepenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex justify-center">
            <img src="/grafico.jpg" alt="Grafh budget" />
        </div>
        <div className="flex flex-col justify-center items-center gap-8">
            <button
                type="button"
                className="bg-pink-600 hover:bg-pink-500 w-full p-2 text-white uppercase font-bold rounded-lg"
            >
                Reset App
            </button>
            <AmountDisplay 
            label="Budget"
            amount={state.budget}
            />
            <AmountDisplay 
            label="Avalible"
            amount={remainigBudget}
            />
            <AmountDisplay 
            label="Spent"
            amount={totalExepenses}
            />
        </div>
    </div>
  )
}

export default BudgetTracker
