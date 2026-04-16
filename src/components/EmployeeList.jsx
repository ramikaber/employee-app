function EmployeeList(props) {
    const employees = props.employees;

    return (
        <div>
            <h2>Employee List</h2>
            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(function(emp) {
                            return (
                            <tr
                            key={emp.id}
                            className={emp.salary > 80000 ? "highlisht" : ""}
                            >
                                <td>{emp.id }</td>
                                <td>{emp.name}</td>
                                <td>{emp.department}</td>
                                <td>{emp.salary.toLocaleString()}</td>
                            </tr>
                            );
                            })}
                    </tbody>
                </table>
            )}
            <p className="note">* Green rows = salary above $80,000</p>
        </div>
    );

}

export default EmployeeList;