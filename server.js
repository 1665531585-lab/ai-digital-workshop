import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("."));

app.post("/api/generate", async (req, res) => {
  const { thesis, risk, audience } = req.body;

  const prompt = `
你是内容工厂引擎。
总论点：${thesis}
风险边界：${risk}
受众：${audience}

请生成三种表达：
1）给投资者
2）给技术决策者
3）给大众读者
  `;

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await r.json();
    res.json({ result: data.choices[0].message.content });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => {
  console.log("Local: http://localhost:3000");
});
