import axios from "axios";
import { BASE_URL } from "../constants/query";

const AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

AxiosInstance.interceptors.request.use(
  (config) => {
    // can write some logic to get token from localstorage and add to header
    return config;
  },
  (error) => Promise.reject(error)
);


AxiosInstance.interceptors.response.use((response)=>response, (error)=>{
    const originalRequest=error.config;
    if(error.response.status===401 && !originalRequest._retry){
        originalRequest._retry=true;
        // can write some logic to refresh token
    }
    Promise.reject(error);
})

export default AxiosInstance;