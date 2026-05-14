    const musicModel = require("../models/music.model"); 
    const albumModel = require ("../models/album.model");
    const {uploadFile}  = require("../services/storage.services"); 
    const jwt = require ("jsonwebtoken"); 


    async function createmusic(req, res){ 

        const token = req.cookies.token;   

        const {title} = req.body
        const file = req.file 

        const result = await uploadFile(file.buffer.toString("base64"))  

        const music = await musicModel.create({
            uri : result.url,
            title,
            artist : req.user.id,  
        })

        res.status(201).json({
            message : "Music created successfully",
            music: {
                id : music._id,
                uri : music.uri,
                title : music.title,
                artist : music.artist, 
            }
        })

        } 



    async function createalbum(req, res) {
    const token = req.cookies.token;

        const { title, musics } = req.body;

        // Since this is inside the try, 'decoded' is defined!
        const album = await albumModel.create({
            title,
            artist: req.user.id, // Use req.user.id instead of decoded.id 
            musics: musics,
        });

        return res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        });

    } 


    async function getallmusics(req, res) {
    try {
        // .populate("artist", "name") is great—it links the artist ID to their actual name
        const musics = await musicModel.find().limit(1).populate("artist", "name").select("-__v"); // Exclude the __v field

        res.status(200).json({
            message: "Musics retrieved successfully",
            musics: musics,
        });
    } catch (error) {
        console.error("Error fetching music:", error);
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        });
    }
} 


async function getAllAlbums(req, res){

    const album = await albumModel.find().populate("artist").populate("musics"); 

    res.status(200).json({
        message : "Albums retrieved successfully",
        albums : album, 
     }) 
}


async function getAlbumById(req, res) {
    // Change this line! 
    // Since your route says "/albums/:id", the value is in req.params.id
    const { id } = req.params; 

    const album = await albumModel.findById(id).populate("artist").populate("musics"); 

    if (!album) {
        return res.status(404).json({
            message: "Album not found" 
        }); 
    }

    // IMPORTANT: You must send a response back to Postman!
    return res.status(200).json({
        message: "Album retrieved successfully",
        album
    });
} 

module.exports = { createmusic, createalbum, getallmusics, getAllAlbums, getAlbumById };    