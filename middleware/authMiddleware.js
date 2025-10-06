const jwt = require('jsonwebtoken');
const SECRET = 'ACCESS_SECRET';

exports.verifyToken = (req, res, next) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json({ message: 'No token' });

    jwt.verify(token, SECRET, (err, user) => {

        if (err) {
            console.log('Token Expired');
            return res.status(401).json({ message: 'Token expired' });
        }

        req.user = user;
        next();
    });
};
