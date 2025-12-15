import { useState, useEffect } from "react"
import axios from "axios"

const Axios = ({}) =>{

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
    // fetch("http://127.0.0.1:5000/list")
    // .then(res => {
    //   if(!res.ok) throw new Error("Failed to fetch")
    //     return res.json()
    // })
    // .then(data => setData(data))
    // .catch(err => setError(err.message))
    // .finally(()=> setLoading(false))

    axios
      .get("https://damaal-be.onrender.com/list")
      .then(res => setData(res.data))
      .catch(error => setError(error))
      .finally(()=>setLoading(false))
  },[])

  if (loading) return <h3>Loading....</h3>
  if (error) return <h3>Error : {error}</h3>

  return(<>
  <ul>
    {data.map(item => (
      <li key={item.id}>{item.log}</li>
    ))}
  </ul>
  </>)
}

export default Axios