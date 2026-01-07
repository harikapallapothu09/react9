import { useState } from "react";

function AddStudent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAddStudent = () => {
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Student added:", data);
        setName("");
        setEmail("");
      });
  };

  return (
    <div>
      <h3 className="student-list">Add Student</h3>

      <input
        type="text"
        placeholder="Enter your name"
        className="input"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter your email"
        className="input"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleAddStudent}>Add Student</button>
    </div>
  );
}

export default AddStudent;
