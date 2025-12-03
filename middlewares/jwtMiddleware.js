const jwt=require('jsonwebtoken')

const jwtMiddleWare=(req,res,next)=>{
    console.log("Inside jwtMiddleWare");
    console.log(req.headers['authorization']);
    

    const token=req.headers['authorization'].split(" ")[1]
    
    if(token){
        
        try{
            const jwtResponse=jwt.verify(token,process.env.JWT_PASSWORD)
            req.userId=jwtResponse.userId
            next()
            
            
        }catch(err){
            res.status(401).json("Authorization Failed , Please Login Again !!")
        }
    }
    else{
        res.status(402).json("Token Missing")
    }
    
    
    
}

module.exports=jwtMiddleWare