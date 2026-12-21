const jwt = require('jsonwebtoken');
function auth(required=true){return(req,res,next)=>{const h=req.headers.authorization||'';const token=h.startsWith('Bearer ')?h.slice(7):null;if(!token)return required?res.status(401).json({error:'Authentication required'}):next();try{req.user=jwt.verify(token,process.env.JWT_SECRET);next();}catch{return res.status(401).json({error:'Invalid or expired token'});}};}
function admin(req,res,next){if(!req.user||req.user.role!=='admin')return res.status(403).json({error:'Admin access required'});next();}
module.exports={auth,admin};
