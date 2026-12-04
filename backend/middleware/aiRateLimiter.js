import {rateLimit} from "express-rate-limit"

const aiRateLimiter =rateLimit({windowMs:1*60*1000,limt:5,
    standardHeaders:true,legacyHeaders:false,
    message:"Too many requests from this IP, please try again after a minute"})

export default aiRateLimiter