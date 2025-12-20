import { getLogs } from "../Backend/services"
import {useState, useEffect} from "react"
import Loader from "../Loader/Loader"

const Logs = () =>{

    const [data, setData] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        fetchlogs()
    },[]) 
    const fetchlogs = async() =>{
        try{
            setLoading(true)
            setError(null)

            const data = await getLogs()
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
        <ul>
        {data.map(item => (
                <li key={item.id}>log : {item.log}</li>
        ))}
        </ul>
        </>
    )


}


export default Logs