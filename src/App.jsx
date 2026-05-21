
import './App.css';
import { useContext, useState } from "react";
import { AuthContext, AuthProvider } from "./Context/AuthContext";
import { ExpenseProvider } from "./Context/Expense";
import DashBoard from "./Components/DashBoard";

const AppContent = () => {
  const [username, setUsername] = useState("");
  const { isAuthenticated, login } = useContext(AuthContext);

  const handleLogin = () => {
    const name = username.trim();
    if (name) {
      login(name);
      setUsername("");
    }
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <div>
          <h1>Please log in to access the dashboard</h1>
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}/>
            <button onClick={handleLogin}>Log In</button>
          </div>
        </div>
      ) : (
        <DashBoard />
      )}
    </div>
  );
};

export default function AppMain() {
  return (
    <AuthProvider>
      <ExpenseProvider>
        <AppContent />
      </ExpenseProvider>
    </AuthProvider>
  );
}