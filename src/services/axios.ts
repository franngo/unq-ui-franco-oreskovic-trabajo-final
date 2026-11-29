import axios from "axios";

const axiosInstance = axios.create({ baseURL: "https://word-api-hmlg.vercel.app/", timeout: 10000, });

export default axiosInstance;