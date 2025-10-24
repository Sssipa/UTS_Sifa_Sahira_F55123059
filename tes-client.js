import { sendRequest } from "./client.js";      

sendRequest('/', 'GET');
sendRequest(
    "/geometry",
    "POST",
    JSON.stringify({ 
        tittle: "Belajar Node.js", 
        description: "Mempelajari dasar-dasar Node.js",
    })
);