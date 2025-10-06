const jwt = require('jsonwebtoken');

const USER = { username: 'user', password: '1234' };
let refreshTokens = [];

const SECRET = 'ACCESS_SECRET';
const REFRESH_SECRET = 'REFRESH_SECRET';

const generateAccessToken = (user) => jwt.sign(user, SECRET, { expiresIn: '15s' });

const generateRefreshToken = (user) => jwt.sign(user, REFRESH_SECRET, { expiresIn: '10m' });


exports.login = (req, res) => {
    const { username, password } = req.body;
    if (username !== USER.username || password !== USER.password) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = { username };
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    refreshTokens.push(refreshToken);

    res.cookie('accessToken', accessToken, { httpOnly: true, maxAge: 15 * 1000 })
    res.cookie('refreshToken', refreshToken, { httpOnly: true, maxAge: 600 * 1000 })
    res.json({ message: 'Logged in successfully' });
};


exports.refresh = (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return res.sendStatus(401);
    if (!refreshTokens.includes(refreshToken)) return res.sendStatus(403);

    jwt.verify(refreshToken, REFRESH_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);

        const accessToken = generateAccessToken({ username: user.username });

        res.cookie('accessToken', accessToken, { httpOnly: true, maxAge: 15 * 1000 });
        console.log('Token Refreshed');
        res.json({ message: 'Token refreshed' });
    });
};

exports.logout = (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    refreshTokens = refreshTokens.filter(t => t !== refreshToken);

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
};
