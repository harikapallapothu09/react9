import { useEffect, useState } from "react";


function App() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetch('https://jsonplaceholder.typicode.com/posts');
        const response = await data.json();
        setProduct(response);
      }
      catch (error) {
        setError(error.message)
      }
      finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [])

  if (loading) {
    return <h3> Loading...</h3>
  }
  if (error) {
    return <h3>Error...{error}</h3>
  }
  return (
    <div className="App">
      <ul>
        {product.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
      </ul>
    </div>
  );
}

export default App;
