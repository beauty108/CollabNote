require('dotenv').config();
// console.log("MONGO_URI =", process.env.MONGO_URI);
const mongoose = require('mongoose');
const Document = require('./Document');

if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is missing in .env file");
    process.exit(1);
}

const defaultValue = "";

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
        startSocketServer();
    } catch (err) {
        console.error("MongoDB Connection Error:", err);
        process.exit(1);
    }
}

connectDB();

function startSocketServer() {

    const io = require('socket.io')(3001, {
        cors: {
            origin: "http://localhost:3000",
            methods: ["GET", "POST"],
        },
    });

    console.log("Socket.IO running on port 3001");
    const defaultValue = ""

    io.on("connection", socket =>{
        socket.on('get-document', async documentID => {
            const document = await findOrCreateDocument(documentID)
            socket.join(documentID)
            socket.emit("load-document", document.data) 

            socket.on('send-changes', delta => {
                socket.broadcast.to(documentID).emit("receive-changes", delta)
            })
            socket.on('save-document', async data => {
                await Document.findByIdAndUpdate(documentID, {data})
            });
        });
    });
    // console.log("Socket.IO running on port 3001");
}

async function findOrCreateDocument(id) {
    if (id == null) return;
    const document = await Document.findById(id)
    if (document) return document
    return await Document.create({_id: id, data: defaultValue})
}