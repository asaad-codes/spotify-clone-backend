const userModel = require("../models/user.model"); 
const jwt = require ("jsonwebtoken");  
const bcrypt = require("bcryptjs"); 


async function registeruser(req, res){
    const {username , email , password , role = "user"} = req.body  

    // Check if user already exists

    const isUserAlreadyExist = await userModel.findOne({
        $or : [
            {username : username},
            {email : email} 
        ]
    })

    if(isUserAlreadyExist){
        return res.status(409).json({
            message : "User with the same username or email already exists"}) 
    }

    const hash = await bcrypt.hash(password, 10) 

    const user = await userModel.create({
        username,
        email,
        password : hash,
        role 
    })

    const token = jwt.sign({ 
        id: user._id,
        role : user.role, 
    }, process.env.JWT_SECRET) 

    res.cookie("token", token) 

    res.status(201).json({
        message : "User registered successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role, 
        }
    })
}

async function loginuser(req, res){ 
    const {username, email, password} = req.body 

    const user = await userModel.findOne({
        $or : [
            {username},
            {email}  
        ] 
    })

    if(!user){
        return res.status(401).json({ 
            message : "Invalid username or email"  
        })
    }

    const ispasswordvalid = await bcrypt.compare(password , user.password)

    if(!ispasswordvalid){
        return res.status(401).json({
            message : "Invalid password" 
        })
    }

    const token = jwt.sign({
        id : user._id,  
        role : user.role, 
    }, process.env.JWT_SECRET) 

    res.cookie("token", token) 

    res.status(200).json({
        message : "User logged in successfully", 
        user :{
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role, 
        }
    })
}


async function logoutuser(req , res){
    res.clearCookie("token") 
    res.status(200).json({
        message : "User logged out successfully"
    })
}

module.exports = {registeruser, loginuser, logoutuser}  