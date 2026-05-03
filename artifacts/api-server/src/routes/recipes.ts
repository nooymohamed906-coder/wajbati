import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router: IRouter = Router();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function extractJson(text: string): string {
  const match = text.match(/\{[\s\S]*\}/);
  if (match) return match[0];
  return text;
}

router.post("/recipes/by-ingredients", async (req, res) => {
  const { ingredients } = req.body as { ingredients: string[] };

  if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
    res.status(400).json({ error: "الرجاء إضافة مكون واحد على الأقل" });
    return;
  }

  const prompt = `أنت مساعد طبخ محترف. المستخدم لديه هذه المكونات فقط: ${ingredients.join("، ")}.
اقترح 3 وصفات يمكن تحضيرها من هذه المكونات أو معظمها.
لكل وصفة اذكر:
- الاسم
- وصف قصير (جملة أو جملتين)
- خطوات التحضير (مرقّمة)
- وقت التحضير التقريبي

أجب بصيغة JSON فقط بهذا الشكل بدون أي نص إضافي:
{
  "recipes": [
    {
      "name": "...",
      "description": "...",
      "steps": ["خطوة 1", "خطوة 2", "..."],
      "time": "15 دقيقة"
    }
  ]
}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      res.status(500).json({ error: "حدث خطأ، حاول مرة ثانية" });
      return;
    }

    const jsonStr = extractJson(content.text);
    const parsed = JSON.parse(jsonStr);
    res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Error fetching recipes by ingredients");
    res.status(500).json({ error: "حدث خطأ، حاول مرة ثانية" });
  }
});

router.post("/recipes/by-name", async (req, res) => {
  const { name } = req.body as { name: string };

  if (!name || typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "الرجاء إدخال اسم الوصفة" });
    return;
  }

  const prompt = `أنت مساعد طبخ محترف. المستخدم يريد وصفة: ${name.trim()}.
أعطه الوصفة الكاملة بالتفصيل.

أجب بصيغة JSON فقط بهذا الشكل بدون أي نص إضافي:
{
  "recipes": [
    {
      "name": "...",
      "description": "...",
      "steps": ["خطوة 1", "خطوة 2", "..."],
      "time": "... دقيقة"
    }
  ]
}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      res.status(500).json({ error: "حدث خطأ، حاول مرة ثانية" });
      return;
    }

    const jsonStr = extractJson(content.text);
    const parsed = JSON.parse(jsonStr);
    res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Error fetching recipe by name");
    res.status(500).json({ error: "حدث خطأ، حاول مرة ثانية" });
  }
});

export default router;
