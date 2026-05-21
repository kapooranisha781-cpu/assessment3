import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { ExpenseContext } from "../Context/Expense";

const DashBoard = () => {
  const { user, logout } = useContext(AuthContext);
  const { expenses = [], removeExpense, addExpense } = useContext(ExpenseContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const total = expenses.reduce((sum, e) => {
    const amt = Number(e.amount) || 0;
    return sum + amt;
  }, 0);

  return (
    <div style={{ padding: 20 }}>
      <header>
        <h2>Welcome, {user?.username ?? "User"}!</h2>
        <button onClick={logout}>Log out</button>
      </header>

      <section>
        <h3>Total Balance</h3>
        <div>₹{total.toFixed(2)}</div>
      </section>

      <section>
        <h4>Add Expense</h4>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!title || !amount) return;
            addExpense({ title, amount: Number(amount) });
            setTitle("");
            setAmount("");
          }}
        >
          <input 
               type = "text"
               placeholder="Title" 
               value={title} 
               onChange={(e) => setTitle(e.target.value)} />

          <input
               type= "number" 
               placeholder="Amount" 
               value={amount} 
               onChange={(e) => setAmount(e.target.value)} />

          <button
             type="submit">Add</button>

        </form>
        <h3>Expenses</h3>
        {expenses.length === 0 ? (
          <p>No expenses yet.</p>
        ) : (
          <ul>
            {expenses.map((exp) => (
              <li key={exp.id}>
                <div>
                  <div>{exp.title || "Untitled"}</div>
                  <div>{exp.category || "Uncategorized"}</div>
                </div>
                <div>
                  <div>₹{(Number(exp.amount) || 0).toFixed(2)}</div>
                  <button onClick={() => removeExpense(exp.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default DashBoard;