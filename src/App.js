import { useState, useEffect } from "react";
import EmployeeList from "./components/EmployeeList";
import AddEmployee from "./components/AddEmployee";
import "./App.css";

function App() {
  const [employess, setEmployees] = useState([]);
  const [view, setView] = useState("list");

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  const handleAddEmployee = (employee) => {
    const newId = 
    EmployeeList.length > 0
      ? Math.max(...employees.map((e) => e.id)) + 1
      : 1;
    setEmployees([...employees, { ...newEmployee, id: newId }]);
    setView("list");
  };
  
  return (
    <div className="app-container">
      <h1>Employee Management</h1>

      <div className="nav-buttons">
        {view === "list" ? (
          <button onClick={() => setView("form")}>Add Employee</button>
        ) : (
          <button onClick={() => setView("list")}>Back to List</button>
        )}
      </div>

      {view === "list" ? (
        <EmployeeList employees={employees} />
      ) : (
        <AddEmployee onAdd={handleAddEmployee} />
      )}
    </div>
    );   
}

export default App;