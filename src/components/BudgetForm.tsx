import { useState, ChangeEvent, useMemo, FormEvent } from "react"
import { useBudget } from "../hooks/useBudget.hook";


const BudgetForm = () => {

    const [budget, setBudget] = useState(0);
    const {dispatch} = useBudget();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber);
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      dispatch({ type: 'add-budget', paylod: { budget }})
    }

    const isValid = useMemo(() => {
      return isNaN(budget) || budget <= 0;
    },[budget])

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="flex flex-col space-y-5">
            <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                Define budget 
            </label>
        </div>
        <input 
        id="budget"
        type="number" 
        className="w-full bg-white border border-gray-200 p-2" 
        placeholder="Define your budget"
        name="budget"
        value={budget}
        onChange={handleChange}
        />
        <input type="submit" 
        className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40"
        value="Define Budget"
        disabled={isValid}
         />
    </form>
  )
}

export default BudgetForm
