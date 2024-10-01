import { createContext, useReducer, Dispatch, ReactNode, useMemo } from "react";
import {
  BudgetActions,
  budgetReducer,
  BudgetState,
  initialState,
} from "../reducers/budget.reducers";

type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  totalExepenses: number,
  remainigBudget: number
};

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetContext = createContext<BudgetContextProps>(null!);

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  const totalExepenses = useMemo(() => state.expense.reduce((total, expense) => expense.amount + total, 0),[state.expense]);

  const remainigBudget = state.budget - totalExepenses;

  return (
    <BudgetContext.Provider
      value={{
        state,
        dispatch,
        totalExepenses,
        remainigBudget
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};
