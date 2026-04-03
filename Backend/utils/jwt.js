import jwt from 'jsonwebtoken';
const SECRET = "my_secret_key"
export const generateToken = (user) => {
  return jwt.sign({id:user._id,
    role:user.role
  }, 
  SECRET, 
  { expiresIn: '1h' });}
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET); 
  }
    catch (err) { throw new Error('Invalid token'); }
  }