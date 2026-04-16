import { useState } from "react";

function AddEmployee({ onAdd }) {
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("IT");
    const [salary, setSalary] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Name is required.");
            return;
        }
        if (!salary || Number(salary) <= 0) {
            setError("Salary must be greater than 0.");
            return;
        }

        onAdd({
            name: name.trim(),
            department,
            salary: Number(salary),
        });

    };
    
    return (
        <div className="form-container">
            <h2>Add New Employee</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name"
                    />
                </div>

                <div className="form-group">
                    <label>Department:</label>
                    <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                    >
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Salary:</label>
                    <input
                        type="number"
                        value={salary}
                        onChange={(e) => setSalary(e.target.value)}
                        placeholder="Enter salary (e.g. 60000)"
                        min="1"
                    />
                </div>

                <button type="submit">Add Employee</button>
            </form>
        </div>
    );
}

export default AddEmployee;
