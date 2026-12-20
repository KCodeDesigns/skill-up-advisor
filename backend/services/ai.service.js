import dotenv from "dotenv";
import OpenAI from "openai";
import { buildRoadmapPrompt } from "./prompt-builder.js";

dotenv.config();


function getGroqClient(){
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        throw new Error("GROQ_API_KEY is not set");
    }

    return new OpenAI({
        apiKey,
        baseURL: "https://api.groq.com/openai/v1",
    });

}

export async function generateRoadmap(userProfile) {

    const groqClient = getGroqClient();

    const prompt = buildRoadmapPrompt(userProfile);

    console.log("Generated Prompt:", prompt);

    const response = await groqClient.chat.completions.create({

        model: "openai/gpt-oss-120b",
        messages:[
            {
                role: "system",
                content: "You are an expert technical career advisor."
            },
            {
                role: "user",
                content: prompt
            }
        ],
         temperature: 0.7


    })

    return response.choices[0].message.content;



}

export async function generateAnswer(profile){

    const groq = getGroqClient();

    const response = await groq.chat.completions.create({
        model: "openai/gpt-oss-120b",
        messages:[
            {
                role: "system",
                content: "You are a helpful AI career advisor."
            },
            {
                role: "user",
                content: profile
            }
        ]

    })

    return response .choices[0].message.content;
};