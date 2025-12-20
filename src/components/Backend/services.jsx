import axios from "axios";

const API_URL = "https://damaal-be.onrender.com";

// READ
export const getLogs = async () => {
  try {
    const res = await axios.get(`${API_URL}/list`);
    return res.data;
  } catch (err) {
    throw err;
  }
}
