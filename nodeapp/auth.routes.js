const express = require('express');
const router = express.Router();
const authController= require('./auth.controller');
const authMiddleware = require('./middleware/auth.middleware');

router.post('/register',authController.register)
router.post('/login',authController.login)

router.get('/profile',authMiddleware,(req,res)=>{
    res.json({
        message: "Welcome to your profile",
        userId: req.user.id
    })
})

module.exports= router;
