const User = require("./schema/user.model");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.register= async(req,res)=>{
    try{
        const {name, email, password}= req.body;
        // check if user exists
        const exitUser = await User.findOne({email});
        if(exitUser){
            return res.status(400).json({message: "Email already register"})
        }
                // Hash password
            const hashPassword= await bcrypt.hash(password,10);
             // Create user
             const user = await User.create({
                name,
                email,
                password: hashPassword
             })
             res.status(201).json({
                message: 'user register succesfully',
                user
             })

        
    }catch(error){
        res.status(500).json({error: error.message})
    }
}

exports.login= async(req,res)=>{
    try{
        const {email,password}= req.body;
        // check user 
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid email or password"})
        }
        const isMatch= await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"})
        }
        // Genrate Token 
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        );
        res.json({
            message:"Login proper",
            token
        })
    }catch(err){
        res.status(500).json({error: err.message})
    }
}