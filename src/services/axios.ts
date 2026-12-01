import axios from "axios";

const axiosInstance = axios.create({ baseURL: "https://word-api-pied.vercel.app/", timeout: 10000, });

export default axiosInstance;