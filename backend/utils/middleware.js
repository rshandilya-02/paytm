import jwt from 'jsonwebtoken';


export const auth = async (req, res,next) => {
    const token = req.headers['authorization'];
    if (!token) return res.json({
        status: 501,
        message: "token missing"
    });

    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        if (!decoded) return res.json({
            message: "decode of token failed"
        });

        req.userId = decoded.userId;
        next();

    } catch (error) {
        res.status(401).json({
            err: error.message,
            message: "error in middleware"
        })
    }
};