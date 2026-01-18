import { getLatest } from "../Backend/services"
import {useState, useEffect} from "react"
import Loader from "../Loader/Loader"
import AddLog from "./AddLog"

const Home = () =>{

    const [data, setData] = useState([])
    const [Latest, setLatest] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        fetchlogs()
    },[]) 
    const fetchlogs = async() =>{
        try{
            setLoading(true)
            setError(null)

            const data = await getLatest()
            setData(data)
        }
        catch(err){
            setError(err.response?.data?.message || err.message || "Something went wrong")
        }
        finally{
            setLoading(false)
        }
    }

    if (loading) return <Loader/>



    return(
        <>
        <div className="home-container">
        <div>
        <h1>Last Updated Story and Its Advice</h1>
        {data.map(item => (
            <ul>
                <li key={item.id}><h3>Log</h3> <div className="text-container"> {item.log}</div></li>
                <li key={item.id}><h3>Mentor</h3> <div className="text-container"> {item.advice}</div></li>
                <li><h3>Expense </h3> <div className="text-container">{item.expense_advice} </div></li>
            </ul>
        ))} 
        </div>

        <AddLog/>
        </div>
        </>
    )


}


export default Home