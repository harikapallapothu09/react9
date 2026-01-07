import {  useState } from "react";
import axios from "axios";

function App() {
 
    const[title, setTitle] = useState('');

    const handleSubmit = (e)=>{
        e.preventDefault();

        axios.put('https://jsonplaceholder.typicode.com/posts/3',{
            title: title,
            body: "this is a new post",
            userId: 1
        })
        .then((response)=>{
            setTitle('');
            console.log(response.data);
        })
        .catch((error)=>{
            console.log(error)
        })
    }

    return (
        <>
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Your message" value={title} onChange={(e)=> setTitle(e.target.value)}/>
                <button type="submit" >Submit</button>
            </form>
        </div>
        </>

    )
}

export default App;
