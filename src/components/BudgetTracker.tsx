import AmountDisplay from "./AmountDisplay"


const BudgetTracker = () => {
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
            amount={300}
            />
            <AmountDisplay 
            label="Avalible"
            amount={200}
            />
            <AmountDisplay 
            label="Spent"
            amount={100}
            />
        </div>
    </div>
  )
}

export default BudgetTracker
