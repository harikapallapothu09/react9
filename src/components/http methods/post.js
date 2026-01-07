import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "New Post",
        body: "New post by Harika",
        userId: 2,
      }),
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  return (
    <div>
      {user && (
        <>
          <h2>{user.title}</h2>
          <p>{user.body}</p>
          <p>User ID: {user.userId}</p>
        </>
      )}
    </div>
  );
}

export default App;
