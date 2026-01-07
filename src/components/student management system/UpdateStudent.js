



function UpdateStudent() {
  const handleUpdateStudent = () => {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: 1,

        name: "updated the name with patch"
      
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Student updated:", data);

      });
  };
  return (
    <>
      <div>
        <h2 className="student-list">Update Student</h2>

        <button onClick={handleUpdateStudent}>Update Student</button>
      </div>
    </>
  )
}

export default UpdateStudent;