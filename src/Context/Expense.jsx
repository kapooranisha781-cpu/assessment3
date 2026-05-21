import { createContext, useReducer } from "react";
export const ExpenseContext = createContext();

const initialState = {
  expenses: [],
};

function reducer(state, action) {
  switch (action.type) {

    case "ADD":
      return {
        expenses: [...state.expenses, action.payload],
      };

    case "REMOVE":
      return {
        expenses: state.expenses.filter(
          (item) => item.id !== action.payload
        ),
      };

    default:
      return state;
  }
}
export function ExpenseProvider({ children }) {

  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  function addExpense(expense) {
    dispatch({
      type: "ADD",
      payload: expense,
    });
  }

  function removeExpense(id) {
    dispatch({
      type: "REMOVE",
      payload: id,
    });
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses: state.expenses,
        addExpense,
        removeExpense,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}























