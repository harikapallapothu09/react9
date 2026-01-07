



function ReplaceStudent(){

  const handleReplaceStudent = () => {
    fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: 1,

        name: "updated the name",
        email: "updated the email",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Student replaced:", data);
        
      });
  };
  return (
    <>
    <div>
      <h2 className="student-list">Replace Student</h2>

      <button onClick={handleReplaceStudent}>Replace Student</button>
    </div>
    </>
  )
}

export default ReplaceStudent;