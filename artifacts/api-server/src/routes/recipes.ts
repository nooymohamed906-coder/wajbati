import { Router, type IRouter } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router: IRouter = Router();

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not set");
  return new GoogleGenerativeAI(apiKey);
}

function extractJson(text: string): string {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();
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
    const genAI = getClient();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonStr = extractJson(text);
    const parsed = JSON.parse(jsonStr);
    res.json(parsed);
  } catch (err: unknown) {
    req.log.error({ err }, "Error fetching recipes by ingredients");
    const is429 = typeof err === "object" && err !== null && "status" in err && (err as { status: number }).status === 429;
    res.status(500).json({ error: is429 ? "تجاوزت الحد المسموح به من الطلبات، حاول مرة ثانية بعد دقيقة" : "حدث خطأ، حاول مرة ثانية" });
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
    const genAI = getClient();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonStr = extractJson(text);
    const parsed = JSON.parse(jsonStr);
    res.json(parsed);
  } catch (err: unknown) {
    req.log.error({ err }, "Error fetching recipe by name");
    const is429 = typeof err === "object" && err !== null && "status" in err && (err as { status: number }).status === 429;
    res.status(500).json({ error: is429 ? "تجاوزت الحد المسموح به من الطلبات، حاول مرة ثانية بعد دقيقة" : "حدث خطأ، حاول مرة ثانية" });
  }
});

export default router;
