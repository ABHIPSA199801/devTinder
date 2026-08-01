const express = require('express');
const app = express();

app.use("/test",(req,res)=>{
    res.send("hello form server")
})

app.listen(3000,()=>{
    console.log("Server is running on 3000")
});
