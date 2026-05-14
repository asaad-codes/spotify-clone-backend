const mongoose = require("mongoose"); 

const musicSchema = new mongoose.Schema({
    uri: {
        type: String, // Capital 'S'
        required: true,
    },
    title: {
        type: String, // Capital 'S'
        required: true,
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user", 
        required: true, 
    }
});

// Rename this variable to musicModel
const musicModel = mongoose.model("music", musicSchema); 

module.exports = musicModel; 