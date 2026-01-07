



function DeleteStudent() {

  const handleDeleteStudent = () => {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "DELETE",
      
    })
      
      .then(() => {
        console.log("Student is deleted:");

      });
  };
  return (
    <>
      <div>
        <h2 className="student-list">Delete Student</h2>

        <button onClick={handleDeleteStudent}>Delete Student</button>
      </div>
    </>
  )
}

export default DeleteStudent;
