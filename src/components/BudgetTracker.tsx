import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';
import { useBudget } from "../hooks/useBudget.hook"
import AmountDisplay from "./AmountDisplay"


const BudgetTracker = () => {

    const {state, dispatch, totalExepenses, remainigBudget} = useBudget();
    
    const percentage = +((totalExepenses / state.budget) * 100).toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex justify-center">
            <CircularProgressbar 
                value={percentage}
                styles={buildStyles({
                    pathColor: percentage === 100 ? '#DC2626' : '#3B82F6',
                    trailColor: "#F5F5F5",
                    textSize: 8,
                    textColor:  percentage === 100 ? '#DC2626' : '#3B82F6'
                })}
                text={`${percentage}% spent`}
            />
        </div>
        <div className="flex flex-col justify-center items-center gap-8">
            <button
                type="button"
                className="bg-pink-600 hover:bg-pink-500 w-full p-2 text-white uppercase font-bold rounded-lg"
                onClick={() => dispatch({ type: 'reset-exepense'})}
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
