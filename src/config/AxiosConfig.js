import axios from "axios";

const axiosConfig = axios.create({
    baseURL: "https://api.example.com",
    withCredentials: true,
    headers: {
        "Authorization": `Bearer ${"Inject token here"}`,
    }
})

export default axiosConfig;