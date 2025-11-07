import React, { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async (query = "") => {
    const res = await fetch(`http://localhost:5000/students?search=${query}`);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearch(query);
    fetchStudents(query);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      await fetch(`http://localhost:5000/students/${id}`, { method: "DELETE" });
      fetchStudents(search);
    }
  };

  return (
    <div style={{ margin: "40px auto", width: "60%", textAlign: "center" }}>
      <h1> Student Records</h1>
      <input
        type="text"
        placeholder="Search by ID, name, or course..."
        value={search}
        onChange={handleSearch}
        style={{
          width: "80%",
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #aaa",
        }}
      />

      <table
        border="1"
        width="100%"
        style={{ borderCollapse: "collapse", borderRadius: "10px" }}
      >
        <thead style={{ background: "#007BFF", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No records found</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>{s.age}</td>
                <td>
                  <button
                    onClick={() => handleDelete(s.id, s.name)}
                    style={{
                      background: "red",
                      color: "white",
                      padding: "5px 10px",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
