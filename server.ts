import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "./src/data";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy GoogleGenAI client manager
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Return null to signify key is missing; the app has robust fallback styling simulation
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API: Jewelry Products Catalog
app.get("/api/products", (req, res) => {
  res.json({ products: PRODUCTS });
});

// 3. API: Bespoke AI Jewelry Stylist (Gemini-powered)
app.post("/api/stylist", async (req, res) => {
  const { query, history = [] } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Query parameters are required." });
  }

  const catalogContext = PRODUCTS.map(p => (
    `- ID: "${p.id}", Title: "${p.title}", Category: "${p.category}", Price: $${p.price}, Material options: ${p.materials.join(", ")}, Collection: "${p.collection}". Description: ${p.description}`
  )).join("\n");

  const systemPrompt = `You are the chief curation concierge and bespoke e-commerce jewellery stylist for 'Grab What You Love' - an ultra-luxury boutique for high-end, artisan jewelry.
Your style advice is elegant, highly sophisticated, eloquent, yet concise and completely tailored to the user's specific scenario, outfit, occasion, or recipient. You write in beautiful, spacing-accented Luxury Markdown with quiet confidence. No emojis.

You have direct real-time access to the Grab What You Love curated catalog:
${catalogContext}

Your mission is to:
1. Provide tailored aesthetic ideas (e.g., skin tone coordination, outfit symmetry, layering or stacking tips).
2. Recommend exactly 1, 2, or 3 products from our catalog. You MUST reference them by their precise title and explain why they coordinate beautifully with the user's query.
3. Output your response STRICTLY as a JSON object with this exact structure:
{
  "response": "Your gorgeous lifestyle-focused styling recommendation, written in rich markdown format. Separate into 1-2 small narrative blocks. Discuss metals and gemstone layering elegantly.",
  "recommendedIds": ["id-1", "id-2"] // string array consisting of the precise catalog IDs you recommended
}
Do not enclose your JSON inside codeblocks like \`\`\`json or \`\`\`. Your response must be parsed directly as standard raw JSON. Always propose valid product IDs from the list provided.`;

  try {
    const ai = getAI();
    
    // Fallback if Gemini key is not configured yet
    if (!ai) {
      console.log("No GEMINI_API_KEY detected. Simulating stylist recommendation...");
      
      // Smart simulation depending on keyword matching
      let responseText = "";
      let recommendedIds: string[] = [];
      const lowerQuery = query.toLowerCase();

      if (lowerQuery.includes("ring") || lowerQuery.includes("hand") || lowerQuery.includes("marry") || lowerQuery.includes("wed")) {
        responseText = `### The Solitaire Statement\n\nFor hands that seek continuous sparkles, we highly recommend focusing on pristine solitaire geometry. The **Celestial Solitaire Ring** is calibrated specifically to capture candlelight, offering supreme light dispersion. \n\n*Styling tip*: Stack it with a minimalist band such as the *Helix Whisper Twist Stack Ring* to balance raw texture with linear diamond brilliance. Set them in matching solid Platinum for unified luxury.`;
        recommendedIds = ["lum-solitaire-ring", "eth-twist-band"];
      } else if (lowerQuery.includes("ear") || lowerQuery.includes("pearl") || lowerQuery.includes("wedding") || lowerQuery.includes("bride") || lowerQuery.includes("gift")) {
        responseText = `### Timeless Classical Radiance\n\nFor milestone celebrations or delicate wedding frames, nothing matches the grace of hand-selected pearls. Our **Ethereal Baroque Pearl Drops** dangle suspended from seamless 18k gold threaders, drawing gentle visual focus upward. \n\n*Styling tip*: Pair these unique organic pearls with the delicate **L'Émeraude Royale Pendant** on a low-cut dress, blending high-chroma greenery with shimmering baroque creams.`;
        recommendedIds = ["eth-pearl-drops", "lum-emerald-pendant"];
      } else if (lowerQuery.includes("neck") || lowerQuery.includes("chain") || lowerQuery.includes("pendant") || lowerQuery.includes("collar")) {
        responseText = `### Collaborative Collar Layering\n\nLayering chains is an art of scale. We advise combining the low-profile **Aura Bespoke Tennis Necklace** with the flatter, wider ribbons of the **Helios Substantial Herringbone**. This produces a striking juxtaposition of continuous diamond sparks against solid, liquid gilded mirrors.\n\n*Styling tip*: Select White Gold for the Tennis Necklace and Yellow Gold for the Herringbone to create a contemporary mixed-metals aesthetic.`;
        recommendedIds = ["mod-tennis-necklace", "lum-gilded-chain"];
      } else {
        // General stunning recommendation
        responseText = `### The Refined Everyday Uniform\n\nFor curated everyday luxury, we emphasize architectural statements that feel completely weightless on the body. We suggest anchoring your edit with the solid, polished form of the **Metropolitan Link Cushion Bracelet**, structured to catch reflections as you move.\n\n*Styling tip*: Coordinate this statement bracelet with the **Helix Whisper Twist Stack Ring** on your opposite hand to establish perfect structural balance.`;
        recommendedIds = ["mod-chain-bracelet", "eth-twist-band"];
      }

      // Prepend a gorgeous subtle preview mode notice to the client
      responseText = `*Concierge Mode: Operating in highly curated offline mode (GEMINI_API_KEY not configured in Secrets).* \n\n` + responseText;

      return res.json({
        response: responseText,
        recommendedIds: recommendedIds
      });
    }

    // Call real Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...history.map((h: any) => ({
          role: h.role,
          parts: [{ text: h.text }]
        })),
        { role: "user", parts: [{ text: query }] }
      ],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    });

    const replyText = response.text || "{}";
    
    // Safely parse JSON reply from Gemini
    try {
      const parsed = JSON.parse(replyText.trim());
      res.json(parsed);
    } catch (parseErr) {
      console.error("Failed to parse Gemini output, sending raw text wrapper:", replyText, parseErr);
      res.json({
        response: replyText,
        recommendedIds: []
      });
    }

  } catch (apiError: any) {
    console.error("Gemini API Error:", apiError);
    res.status(500).json({ 
      error: "Our AI styling suite is temporarily calibrating.",
      details: apiError.message 
    });
  }
});


// 4. Vite Dev Server / Static Ingress handling
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Dev: Vite middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Prod: Serving compiled static assets.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GrabWhatYouLove Server running on port ${PORT}`);
  });
}

startServer();
