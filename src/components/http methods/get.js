import { useEffect, useState } from "react";


function App(){

  const [posts, setPosts]= useState([]);

  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>res.json())
    .then((res)=> setPosts(res))
    
  },[])
  return (
    <>
    <div>
      {posts.map((item)=>(
        <h1 key={item.id}>{item.title}</h1>
      ))}
    </div>
    </>
  )
}

export default App;
