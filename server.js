// server.js
import express from "express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// 設定 Gemini API 端點
const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

app.post("/recommendSong", async (req, res) => {
  try {
    const userInput = req.body.query || "";
    if (!userInput) {
      return res.status(400).json({ error: "請輸入歌曲描述" });
    }

    // 呼叫 Gemini Chat Completions API
    const response = await openai.chat.completions.create({
      model: "gemini-2.5-flash", // 或你帳號可用的 Gemini 模型
      messages: [
        {
          role: "system",
          content: "你是音樂推薦助手，依照使用者描述推薦3首歌曲。請提供歌名、歌手與YouTube播放連結。"
        },
        { role: "user", content: userInput }
      ]
    });

    // 回傳 AI 生成的推薦文字
    const recommendation = response.choices[0].message?.content || "";
    res.json({ recommendation });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI 推薦失敗" });
  }
});

// 監聽 3000 端口
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
