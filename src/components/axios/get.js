import axios from 'axios';
import { useEffect, useState } from 'react';



function App(){


    const[posts, setPosts] = useState([]);

    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((response)=> {
            setPosts(response.data)
            console.log(response)          
          
        })
    },[])
    return(
        <>
        <div>
            {posts.map((item)=>(
                <h3 key={item.id}>{item.name}</h3>
            ))}
        </div>
        </>
    )
}

export default App;