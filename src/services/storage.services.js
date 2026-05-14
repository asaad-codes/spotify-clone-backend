const ImageKit = require("imagekit");

const ImageKitClient = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(fileBuffer) {
    // We use the buffer directly from Multer
    const result = await ImageKitClient.upload({
        file: fileBuffer, 
        fileName: "music_" + Date.now() + ".mp3", 
        folder: "spotify/music"   
    });
    return result; 
}

module.exports = { uploadFile }; 