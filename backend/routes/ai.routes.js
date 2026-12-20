import express from "express"
import { generateAnswer, generateRoadmap } from "../services/ai.service.js";
const router = express.Router();

router.post("/ask", async(req, res) =>{

    try{
        const { prompt } = req.body ?? {};

         // Validate incoming prompt
        if (typeof prompt !== "string" || !prompt.trim()) {

            return res.status(400).json({
                success: false,
                error: "Please provide a valid prompt"
            });
        }

        const answer = await generateAnswer(prompt);

        res.json({ success: true, answer });

    } catch (error) {

        console.error("AI request failed:", error);

        res.status(500).json({
            success: false,
            error: "Unable to generate AI response"
        });
    }

})

router.post("/roadmap", async(req, res) => {
    try {
        const userProfile = req.body;

        // validate the input

        if(!Array.isArray(userProfile.skills) 
            || !Array.isArray(userProfile.interests) 
        || typeof userProfile.careerGoal !== 'string' 
        || typeof userProfile.experienceLevel !== 'string' 
        || typeof userProfile.weeklyStudyHours !== 'number') {

            return res.status(400).json({
                success: false,
                error: "Invalid user profile data"
            });
        }

        if(userProfile.skills.length === 0 || 
            userProfile.interests.length === 0 || 
            !userProfile.careerGoal.trim() ||  
            !["Beginner", "Intermediate", "Advanced"]
                .includes(userProfile.experienceLevel) || !userProfile.experienceLevel.trim() ||
             userProfile.weeklyStudyHours <= 0) {

            return res.status(400).json({
                success: false,
                error: "Invalid user profile data"
            });     

        }

        const roadmap = await generateRoadmap(userProfile);

        res.json({ success: true, roadmap });

    }catch(err){

        console.error("Error generating roadmap:", err);

        res.status(500).json({
            success: false,
            error: "Unable to generate roadmap"
        });
    }
})

export default router;