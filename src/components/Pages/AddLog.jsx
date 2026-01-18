import  { postLog } from "../Backend/services"
import { useState } from  "react"

const AddLog = () => {
    const [log, setLog] = useState("")
    const [post, setPost] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)

    const handleSubmit = async (e) =>{
        e.preventDefault()
        
        setLoading(true)
        setError(null)
        setSuccess(null)

        try{
            const res = await postLog({
                log : log,
                expense : {food: {
                amount: 500,
                type: "Spending"
            }
            }
            })
            setSuccess("Added Successfully")
            setLog("")
            console.log(res.data)
        }
        catch(err){
            setError(err.response?.data?.message || err.message || "Something went wrong")
        }
        finally{
            setLoading(false)
        }
    }

    return(
        <>
            <div className="add-log-container">
            <h1 className="title">Add Today's Storyyy</h1>
            <form onSubmit={handleSubmit}>
                <textarea
                className="text-area"
                value={log}
                onChange={(e) => setLog(e.target.value)}
                placeholder="What happened today"
                required
                />
                <select>
                    <option value="food">Food Expense</option>
                    <option value="travel">Travel Expense</option>

                    </select>
                <button type="submit" className="btn" disabled={loading}>{loading ? "Saving..." : "Add Log"}</button>

                </form>

                {error && <p style= {{color:"red"}}>{error}</p>}
                {success && <p style={{color: "green"}}>{success}</p>}
            </div>
        </>
    )


}

export default AddLog
