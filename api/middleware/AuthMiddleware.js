const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
    const str = req.headers.authorization;
    const parts = str.split(' ');
    const jsonString = parts[1];
    const jsonPayloadString = parts.slice(1).join(' '); 
    const jsonObject = JSON.parse(jsonPayloadString);

    const token = jsonObject.token;

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, (process.env.JWT_SECRET).trim());
        console.log('decoded', decoded);

        // TODO this should pass useful data
        req.user = decoded;

        next();
    } 

    catch (error) {
        console.error('Invalid or expired token:', error.message);
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}

module.exports = authMiddleware;
