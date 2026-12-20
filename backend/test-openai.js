
// import dotenv from "dotenv"
// dotenv.config();
import { generateAnswer } from "./services/ai.service.js";
// import OpenAI from "openai";



// const groq = new OpenAI({
//     apiKey: process.env.GROQ_API_KEY,
//     baseURL: process.env.BASE_URL
// });

// export async function generateAnswer1(prompt) {
//     const response = await groq.chat.completions.create({
//         model: "openai/gpt-oss-120b",
//         messages: [
//             {
//                 role: "user",
//                 content: prompt
//             }
//         ]
//     });

//     return response.choices[0].message.content;
// }

const answer = await generateAnswer(
    "Explain system design."
);

console.log("Answer:", answer);

// generateAnswer1("What is the capital of France?").then(answer => {
//     console.log("Answer 1:", answer);
// }).catch(error => {
//     console.error("Error generating answer:", error);
// });