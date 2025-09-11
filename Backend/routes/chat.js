const express = require('express');
const multer = require('multer');
const Thread = require('../models/Thread');
const getOpenAIAPIResponse = require('../utils/openai');
const authMiddleware = require('../middleware/auth');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        // Allow common file types
        const allowedTypes = /jpeg|jpg|png|gif|pdf|txt|doc|docx|mp3|wav|mp4/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Invalid file type'));
        }
    }
});

//test
router.post("/test", async(req, res) => {
    try {
        const thread = new Thread({
            threadId: "abc",
            title: "Testing New Thread2"
        });

        const response = await thread.save();
        res.send(response);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to save in DB"});
    }
});

//Get all threads
router.get("/thread", authMiddleware, async(req, res) => {
    try {
        const threads = await Thread.find({ userId: req.userId }).sort({updatedAt: -1});
        //descending order of updatedAt...most recent data on top
        res.json(threads);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

router.get("/thread/:threadId", authMiddleware, async(req, res) => {
    const {threadId} = req.params;

    try {
        const thread = await Thread.findOne({threadId, userId: req.userId});

        if(!thread) {
            res.status(404).json({error: "Thread not found"});
        }

        res.json(thread.messages);
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
});

router.delete("/thread/:threadId", authMiddleware, async (req, res) => {
    const {threadId} = req.params;
    try {
        const deletedThread = await Thread.findOneAndDelete({threadId, userId: req.userId});
        if(!deletedThread) {
            res.status(404).json({error: "Thread not found"});
        }
        res.status(200).json({success : "Thread deleted successfully"});
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});

router.put("/thread/:threadId", authMiddleware, async (req, res) => {
    const {threadId} = req.params;
    const {title} = req.body;
    
    if (!title || title.trim().length === 0) {
        return res.status(400).json({error: "Title is required"});
    }
    
    try {
        const thread = await Thread.findOneAndUpdate(
            {threadId, userId: req.userId}, 
            {title: title.trim(), updatedAt: new Date()}, 
            {new: true}
        );
        
        if(!thread) {
            return res.status(404).json({error: "Thread not found"});
        }
        
        res.status(200).json({success: "Thread title updated successfully", thread: {threadId: thread.threadId, title: thread.title}});
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Failed to update thread title"});
    }
});

router.post("/chat", authMiddleware, upload.fields([
    { name: 'file', maxCount: 1 },
    { name: 'audio', maxCount: 1 }
]), async(req, res) => {
    const {threadId, message} = req.body;
    if(!threadId || !message) {
        return res.status(400).json({error: "missing required fields"});
    }
    
    try {
        let thread = await Thread.findOne({threadId, userId: req.userId});
        let userMessage = message;
        
        // Handle file upload
        if (req.files && req.files.file) {
            const uploadedFile = req.files.file[0];
            userMessage += `\n[File uploaded: ${uploadedFile.originalname}]`;
            
            // For text files, read content and append to message
            if (uploadedFile.mimetype === 'text/plain') {
                try {
                    const fileContent = fs.readFileSync(uploadedFile.path, 'utf8');
                    userMessage += `\nFile content:\n${fileContent}`;
                } catch (error) {
                    console.log('Error reading file:', error);
                }
            }
            
            // Clean up uploaded file after processing
            fs.unlink(uploadedFile.path, (err) => {
                if (err) console.log('Error deleting file:', err);
            });
        }
        
        // Handle audio upload
        if (req.files && req.files.audio) {
            const audioFile = req.files.audio[0];
            userMessage += `\n[Voice message: ${audioFile.originalname}]`;
            
            // Note: For actual speech-to-text conversion, you would integrate 
            // with services like OpenAI Whisper, Google Speech-to-Text, etc.
            // For now, we'll just acknowledge the audio was received
            
            // Clean up uploaded audio file
            fs.unlink(audioFile.path, (err) => {
                if (err) console.log('Error deleting audio file:', err);
            });
        }
        
        // Generate a better title from the message
        let chatTitle = message;
        if (message.length > 50) {
            chatTitle = message.substring(0, 47) + "...";
        }
        
        if(!thread) {
            thread = new Thread({
                threadId,
                userId: req.userId,
                title: chatTitle,
                messages: [{role: "user", content: userMessage}]
            });
        } else {
            thread.messages.push({role: "user", content: userMessage});
        }
        
        const assistantReply = await getOpenAIAPIResponse(userMessage);
        thread.messages.push({role: "assistant", content: assistantReply});
        thread.updatedAt = new Date();
        await thread.save();
        res.json({reply: assistantReply});
    } catch(err) {
        console.log(err);
        res.status(500).json({error: "something went wrong"});
    }
});




module.exports = router;