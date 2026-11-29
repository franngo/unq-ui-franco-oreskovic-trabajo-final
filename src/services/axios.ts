import axios from "axios";

const axiosInstance = axios.create({ baseURL: "https://word-api-hmlg.vercel.app/" });

export default axiosInstance;