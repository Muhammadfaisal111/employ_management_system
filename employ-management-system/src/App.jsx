import Login from "./Components/Auth/Login";
import EmployeeDasboard from "./Components/Dasboard/EmployeeDasboard";
import AdminDasboard from "./Components/Dasboard/AdminDasboard";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./Context/ContextProvider";

function App() {
  const [user, setUser] = useState(null);
  const Authdata = useContext(AuthContext);
  useEffect(() => {
    if (Authdata) {
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (loggedInUser) {
        setUser(loggedInUser.role);
      }
    }
  }, [Authdata]);

  const handleLogin = (email, password) => {
    if (
      Authdata &&
      Authdata.employees.find((e) => email == e.email && password == e.password)
    ) {
      setUser("user");
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "employee" })
      );
    } else if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else {
      alert("wrong credientials");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "user" ? <AdminDasboard /> : <EmployeeDasboard />}
    </>
  );
}

export default App;
