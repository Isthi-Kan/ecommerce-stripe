import jwt from 'jsonwebtoken';

const authUser = (req, res, next) => {

    const headerToken = req.headers?.token;
    const authHeader = req.headers?.authorization;
    const bearerToken = typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')
        ? authHeader.slice(7).trim()
        : null;
    const token = bearerToken || headerToken;

    if (!token) {
        return res.status(401).json({ success: false, message: 'Unauthorized. Login again.' });
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ success: false, message: error.message });
    }


}

export default authUser;