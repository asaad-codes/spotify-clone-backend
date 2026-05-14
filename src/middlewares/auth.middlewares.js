const jwt = require("jsonwebtoken"); 



async function authArtist(req, res, next){


    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "unauthorized" 
        })
    }

    try{

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if(decoded.role !== "artist"){
            return res.status(403).json({
                message : "You are not authorized to perform this action" 
            }) 
        }

        req.user = decoded; // Attach the decoded token to the request object for later use

        next(); 
    }  

    catch(error){
        return res.status(401).json({
            message : "unauthorized" 
        })
    }
}

async function authUser(req , res, next){ 

    const token = req.cookies.token; 

    if(!token){
        return res.status(401).json({
            message : "unauthorized" 
        })
    } 
    
    try{
        const decoded = jwt.verify(token , process.env.JWT_SECRET);

        if(decoded.role !== "user" && decoded.role !== "artist"){
            return res.status(403).json({
                message : "You dont have permission to perform this action" 
            }) 
        } 

        req.user = decoded; 

        next(); 
    } 

    catch(err){
        return res.status(401).json({
            message : "unauthorized" 
         }) 
    }
}


// async function authAlbum(req, res , next){
//     const token = req.cookies.token;

//     if(!token){
//         return res.status(401).json({
//             message : "unauthorized" 
//         })
//     }  

//     try{
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         if(decoded.role !== "artist"){
//             return res.status(403).json({
//                 message : "You are not authorized to perform this action" 
//             }) 
//         } 
//     } 

//     catch(error){
//         return res.status(401).json({
//             message : "unauthorized" 
//         }) 
//     }
// }





module.exports = { authArtist, authUser}; 