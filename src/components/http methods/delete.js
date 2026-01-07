

function App() {

  const handlePost = ()=>{
    fetch('https://jsonplaceholder.typicode.com/posts/2', {
    method: "DELETE"
  })
  
  .then(()=>{
    console.log("the DATA IS DELETED")
  })


  }

  return (
    <>
  <button onClick={handlePost}>Load</button>
    </>
  )
}

export default App;