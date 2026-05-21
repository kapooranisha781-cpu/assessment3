import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import DashBoard from "./components/DashBoard";

const App = () => {
  const { isAuthenticated, login } = useContext(AuthContext);

  const handleLogin = () => {
    const username = prompt("Enter your username:");
    if (username) {
      login(username);
    }
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <div>
          <h1>Please log in to access the dashboard</h1>
          <button onClick={handleLogin}>Log In</button>
        </div>
        ) : (
            <DashBoard />
        )}
    </div>
  );
};

export default App;
