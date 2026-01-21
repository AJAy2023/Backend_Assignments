
const  express  = require("express");
const app  = express();
require("dotenv").config();




const port = process.env.PORT || 7000

app.get('/',  (req, res)=>{
    res.status(200).json({
        status:'ok',
        message:'hello world !',
        prod_url:process.env.NODE_ENV,
        timestamp:new Date()
    });
});



//  create the error  

app.use((req, res, next)=>{
    const error  = new Error("route not found");
    error.status = 404,
    next(error);
});



// golbal error handler to check the error  

app.use((err, req, res , next)=>{
     res.status(err.status || 500).json({
       status:"error",
        error:err.message,
     })
})

app.listen(port,()=>{
    console.log(`the  server is running on the  port : ${port}`);
})