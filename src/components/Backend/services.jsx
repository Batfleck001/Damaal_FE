import axios from "axios";

// const API_URL = "https://damaal-be.onrender.com";
const API_URL = "http://127.0.0.1:5000"

export const getLogs = async () => {
  try {
    const res = await axios.get(`${API_URL}/list`);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export const getLatest = async () => {
  try {
    const res = await axios.get(`${API_URL}/list/latest`);
    return res.data;
  } catch (err) {
    throw err;
  }
}

export const postLog = async (data) => {
  try {
    const res = await axios.post(`${API_URL}/postlog`, data);
    console.log(res)

    return res.data;
  } catch (err) {
    throw err;
  }
}



// export const updateLog = async (id, updatedLog) => {
//   try {
//     const res = await axios.put(`${API_URL}/${id}`, updatedLog);
//     return res.data;
//   } catch (err) {
//     throw err;
//   }
// };

// export const deleteLog = async (id) => {
//   try {
//     const res = await axios.delete(`${API_URL}/${id}`);
//     return res.data;
//   } catch (err) {
//     throw err;
//   }
// };
