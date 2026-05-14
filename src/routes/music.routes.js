const express = require("express");
const musicController = require("../controllers/music.controllers"); 
const authMiddleware = require("../middlewares/auth.middlewares"); 
const multer = require("multer"); 

const upload = multer({
    storage: multer.memoryStorage()
})


const router = express.Router(); 

router.post("/uploads", authMiddleware.authArtist,  upload.single("file"), musicController.createmusic)   

router.post("/album",authMiddleware.authArtist,  musicController.createalbum);     

router.get("/musics", authMiddleware.authUser, musicController.getallmusics);  

router.get("/albums", authMiddleware.authUser, musicController.getAllAlbums);  

router.get("/albums/:id", authMiddleware.authUser, musicController.getAlbumById);  



module.exports = router; 
