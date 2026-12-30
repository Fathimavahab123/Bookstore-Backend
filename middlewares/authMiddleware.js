const jwt=require('jsonwebtoken')

const authMiddleware=(req,res,next)=>{
    console.log("Inside Authentication Middleware");
    const authHeader = req.headers['authorization'];
  const token = authHeader.split(" ")[1];
   console.log(token);
    if(token){
      try{
         const jwtResponse=jwt.verify(token,process.env.JWTSECRET)
       console.log(jwtResponse);
       req.payload=jwtResponse.userMail
       next()
      }catch(error){
    console.log("JWT Error:", error.message);
    res.status(401).json("Invalid Token...Please login")
}
      
    }else{
        res.status(401).json("Authorization failed...Token Missing")
    }
    
}
module.exports=authMiddleware