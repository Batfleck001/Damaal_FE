import axios from "axios"


  const Api = axios.create({
    baseURL : "https://damaal-be.onrender.com",
    headers : {
      "Content-Type" : "application/json"
    },
    timeout : 30000
  })

export default Api