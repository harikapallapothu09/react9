

function App() {

  const handlePost = ()=>{
    fetch('https://jsonplaceholder.typicode.com/posts/2', {
    method: "PUT",
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(
      {
        id:22,
        title: "this is new post",
        body: "Post details",
        userId: '1'
      }
    ),
  })
  .then((res)=> res.json())
  .then((res)=>{
    console.log("the put data is", res)
  })


  }

  return (
    <>
  <button onClick={handlePost}>Load</button>
    </>
  )
}

export default App;