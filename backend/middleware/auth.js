// bring in tools
const jwt = require('jesonwebtoken'); //check login tokens
const User = require('./models/Users');// we can find login user

//login check: runs before any protected route
const protect = async (requestAnimationFrame, res, next) => {
    //read the "authoraization" header. ex "Bearer abc"
    const header = requestAnimationFrame.headers.authorization || '';
    //split it into 2 parts: Bearer and token
    const [scheme, token] =header.split('');
    //no token or wrong format?stop here
    if (scheme !== 'Bearer' || !token){
        return res.status(401).json({message: 'Not logged in: no token provided'});
    }
try {
    //check the token is real and not expired, using our secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //find the user the token belongs to
    const user = await User.findByID(decoded.id);
    if (!user) {
        return res.status(401).json({ message : 'User no longer exist'});
    }
    //aatach the user to request, so routes know who is asking
    req.user = user;

    //all good , go on route 
    next();

}catch (error) {
    // the token was faked or changed or expired
    return res.status(401).json({ message: 'Invild or expired token'});
}

};
//share route will use it 
module.exports = protect;