

function App() {

  const handlePost = ()=>{
    fetch('https://jsonplaceholder.typicode.com/posts', {
    method: "POST",
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(
      {
        title: "this is new post",
        body: "Post details",
        userId: '1'
      }
    ),
  })
  .then((res)=> res.json())
  .then((res)=>{
    console.log("the post data is", res)
  })


  }

  return (
    <>
  <button onClick={handlePost}>Load</button>
    </>
  )
}

export default App;