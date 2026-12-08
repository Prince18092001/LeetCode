import axios from "axios"

// In production (Vercel), empty baseURL routes through Vercel rewrites (HTTPS -> HTTP proxy)
// In local development, connects to the backend running on this machine
const isProduction = import.meta.env.PROD;

const axiosClient = axios.create({
    baseURL: isProduction ? '' : 'http://localhost:3000',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});


export default axiosClient;

