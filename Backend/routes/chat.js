const express = require('express');
const Thread = require('../models/Thread');
const getOpenAIAPIResponse = require('../utils/openai');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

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

router.post("/chat", authMiddleware, async(req, res) => {
    const {threadId, message} = req.body;
    if(!threadId || !message) {
        return res.status(400).json({error: "missing required fields"});
    }
    try {
        let thread = await Thread.findOne({threadId, userId: req.userId});
        if(!thread) {
            thread = new Thread({
                threadId,
                userId: req.userId,
                title: message,
                messages: [{role: "user", content: message}]
            });
        } else {
            thread.messages.push({role: "user", content: message});
        }
        const assistantReply = await getOpenAIAPIResponse(message);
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