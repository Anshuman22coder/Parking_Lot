// middleware/auth.js
/*export const authorize = (role) => {
  return (req, res, next) => {
    // TEMP: hardcode for now
    const userRole = "ADMIN"; 

    if (userRole !== role) {
      return res.status(403).json({ error: "Access denied" });
    }

    next();
  };
};
*/
import {verifyToken} from "../utils/jwt.js"

export const authenticate = (req,res,next)=>{
  try{
    const token=req.headers.authorization.split(" ")[1];
    const decoded=verifyToken(token);
    req.user=decoded;
    next();
  } catch(err){
    res.status(401).json({error:"Unauthorized"});
  }
}