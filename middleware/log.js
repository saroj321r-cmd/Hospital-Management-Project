const log=(req,res,next)=>{
    console.log("Global Middleware Running");
    next();
}

module.exports=log;