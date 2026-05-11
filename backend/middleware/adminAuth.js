import jwt from 'jsonwebtoken';

// Middleware to authenticate admin users
const adminAuth = (req, res, next) => {
    try {
        const { token } = req.headers;

        if (!token) {
            return res.status(401).json({ success: false, message: "Not Authorized Login again" });
        }

        const token_decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (token_decoded !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            return res.status(401).json({ success: false, message: "Not Authorized Login again" });
        }
        next()

    } catch (error) {
        console.log(error);
        res.status(401).json({ success: false, message: "Not Authorized Login again" });

    }
}

export default adminAuth;