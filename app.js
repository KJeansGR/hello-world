//import express module
import express from "express";
6
//Define a port number where the server will listen
const PORT = 3000;

//create an express application
const app = express();

//Define "root" path //annonomous function
app.get('/', (req,res) =>{

    // Send a message to the client
    res.send('Hello, World!');
});

//Start the server
app.listen(PORT, () => {

    console.log(`Server is running at
        http://localhost:${PORT}`);
});