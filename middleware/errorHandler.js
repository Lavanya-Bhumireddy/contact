const errorHandler=(err,req,res,next)=>{
    const statusCode=res.statusCode || 500;
    switch(statusCode){
        case 400:
        res.json({tite:"Validation Failed",message:err.message,stackTrace:err.stack});
        break;
        case 404:
        res.json({tite:"Not Found",message:err.message,stackTrace:err.stack});
        default:
            console.log("Other Error");
        break;
    }
    

};

module.exports=errorHandler;