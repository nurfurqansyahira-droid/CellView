import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { CELLS_DATA, IMAGES_DATA, VIDEOS_DATA, MICROSCOPES_INFO } from "./src/data/microscopyDataset.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Lazy-initialize Gemini AI
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (err) {
        console.error("Failed to initialize GoogleGenAI client:", err);
      }
    }
  }
  return aiClient;
}

// Ensure pre-compiled server uses .js extensions for ES modules or resolve normally in tsx
// Under Vite, let's export our APIs clearly

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 1. Search Cells, Organelles, Processes, and associated imagery/videos
app.get("/api/search", (req, res) => {
  const query = (req.query.q as string || "").toLowerCase().trim();
  const category = req.query.category as string || "all";
  const microType = req.query.microscope as string || "all";

  // Filter cells
  let filteredCells = CELLS_DATA;
  if (category !== "all") {
    filteredCells = filteredCells.filter(c => c.category === category);
  }

  if (query) {
    filteredCells = filteredCells.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.description.toLowerCase().includes(query) ||
      c.function.toLowerCase().includes(query) ||
      c.location.toLowerCase().includes(query)
    );
  }

  // Filter images
  let filteredImages = IMAGES_DATA;
  if (microType !== "all") {
    filteredImages = filteredImages.filter(img => img.microscope_type === microType);
  }
  if (query) {
    filteredImages = filteredImages.filter(img => 
      img.title.toLowerCase().includes(query) ||
      img.microscope_type.toLowerCase().includes(query) ||
      img.stain_used.toLowerCase().includes(query) ||
      img.explanation.what_observed.toLowerCase().includes(query) ||
      img.explanation.biological_significance.toLowerCase().includes(query)
    );
  }

  // Filter videos
  let filteredVideos = VIDEOS_DATA;
  if (microType !== "all") {
    filteredVideos = filteredVideos.filter(vid => vid.microscope_type === microType);
  }
  if (query) {
    filteredVideos = filteredVideos.filter(vid => 
      vid.title.toLowerCase().includes(query) ||
      vid.explanation.toLowerCase().includes(query) ||
      vid.microscope_type.toLowerCase().includes(query)
    );
  }

  res.json({
    cells: filteredCells,
    images: filteredImages,
    videos: filteredVideos
  });
});

// 2. Get Single Cell detailed view along with its associated illustrations and videos
app.get("/api/cells/:id", (req, res) => {
  const cellId = req.params.id;
  const cell = CELLS_DATA.find(c => c.id === cellId);
  if (!cell) {
    return res.status(404).json({ error: "Cell or structural process not found" });
  }

  const images = IMAGES_DATA.filter(img => img.cell_id === cellId);
  const videos = VIDEOS_DATA.filter(vid => vid.cell_id === cellId);

  res.json({
    cell,
    images,
    videos
  });
});

// 3. Get Microscopic Technologies info
app.get("/api/microscopes", (req, res) => {
  res.json(MICROSCOPES_INFO);
});

// 4. CellView AI Tutor: advanced educational chatbot
app.post("/api/tutor", async (req, res) => {
  const { messages, context } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  const latestMessage = messages[messages.length - 1]?.text || "";
  
  // Format prior messages to build a conversational log
  const chatHistory = messages.map(msg => 
    `${msg.role === "user" ? "Student" : "CellView AI Tutor"}: ${msg.text}`
  ).join("\n");

  const contextualPrompt = `
You are the **CellView AI Tutor**, an interactive, highly supportive cell biology and microscopy expert tutor for undergraduate university students.
Your target audience consists of biology, biochemistry, and pre-med students learning molecular cytology.
You explain concepts rigorously but clearly, referencing real life microscopy, stains, and structure dimensions.

Use scientific terms correctly (e.g. biconcave disk, secondary electrons, fluorophores, cristae, MAP2, F-actin, action potential) where relevant.
Keep answers structured using bullet-points, bold face terms, and small markdown tables if needed. DO NOT write continuous blocks of prose.
Keep explanations visually focused: always connect the biology structure back to how it appears under real-life microscopes (TEM, SEM, Confocal, Phase Contrast, Fluorescence, Brightfield).

${context ? `Undergraduate context details showing current student study screen:
- Current Item: ${context.itemName || "General Cellular Exploration"}
- Microscope technique: ${context.microscopeType || "All"}
- Active stains highlighted: ${context.stainsUsed || "None"}` : ""}

Session Question History:
${chatHistory}

TUTOR ANSWER:
`;

  try {
    const ai = getGeminiClient();
    if (!ai) {
      // Offline/Graceful fallback mode so app runs perfectly without API keys
      return res.json({
        text: getOfflineTutorResponse(latestMessage),
        isFallback: true
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contextualPrompt,
      config: {
        systemInstruction: `You are CellView AI Tutor, an interactive, highly supportive biology and microscopy expert tutor for undergraduate university students. Help them dynamically visualize complex cellular systems. Provide precise structural dimensions (nm, µm, etc.) and reference real-life imaging methodologies. Assist beginners by providing fun analogies and examples. Give hints, generate micro-quizzes or interactive trivia items, and end with an engaging follow-up question to probe their cellular logic. Keep markdown visually clean with rich bulleting.`,
        temperature: 0.7,
      }
    });

    res.json({
      text: response.text || "I was unable to formulate a response at this moment. Let's try rephrasing your cellular biology question!",
      isFallback: false
    });

  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ 
      error: "Error contacting Gemini AI Tutor service.",
      details: error.message,
      fallbackText: getOfflineTutorResponse(latestMessage)
    });
  }
});

// Offline Tutor fallback engine
function getOfflineTutorResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("nucleus") || q.includes("blue")) {
    return `### CellView AI Tutor • Blue Staining Concept

The nucleus usually appears vibrant blue in fluorescence microscopy because of **DAPI** or **Hoechst 33342** stains.

* **Target Molecules:** These dyes bind selectively to the minor groove of double-stranded DNA, specifically targeting **AT-rich clusters**.
* **Excitation Peak:** Around **358 nm** (Ultraviolet range).
* **Emission Peak:** Around **461 nm** (Vibrant blue, easily visible to camera sensors).
* **Why it matters:** Staining the nucleus provides a spatial coordinate map, helping researchers measure total cell volume and locate other organelles relative to genetic housing.

*Undergraduate note: Under plain Brightfield light, the nucleus is completely transparent. You MUST use staining to see it!*`;
  }

  if (q.includes("tem") || q.includes("sem") || q.includes("difference")) {
    return `### CellView AI Tutor • TEM vs. SEM Comparison

Undergraduate students frequently confuse Transmission (TEM) and Scanning (SEM) Electron Microscopes. Here is a definitive summary:

| Characteristic | TEM (Transmission) | SEM (Scanning) |
| :--- | :--- | :--- |
| **Electron Path** | Passes *directly through* the ultra-thin specimen | Rebounds and *scans the surface* topographically |
| **Magnification** | Up to **10,000,000x** | Up to **500,000x** |
| **Resolution** | Sub-nanometer (**<0.1 nm**) | Nanometer scale (**1-10 nm**) |
| **Viewing Angle** | Internal 2D slice ultrastructures (e.g. cristae folds) | Exterior 3D spatial landscapes (e.g. membrane blebs) |
| **Specimen Thickness** | Extremely thin (**60–90 nm** slice) | Bulk intact specimens coated with heavy metal |

**Study Tip:** Think of **S**EM for **S**urface (3D) and **T**EM for **T**rough-and-through (2D internal slices!).`;
  }

  if (q.includes("fluorescence") || q.includes("fluorophore")) {
    return `### CellView AI Tutor • Fluorescence Microscopy Utility

**Fluorescence Microscopy** is exceptionally useful in biomedical science because it offers **structural specificity**:

1. **Targeting with Antibodies:** By conjugating fluorophores to specific primary or secondary antibodies, researchers can light up individual proteins (like **MAP2** in dendrites or **Tubulin** in division spindles).
2. **Live-Cell Tracking:** Green Fluorescent Protein (GFP) can be genetically fused to cellular genes to film organelle dynamics inside a living cell, without toxic fixation.
3. **High Contrast:** Target structures glow intensely against a dark background, yielding high signal-to-noise ratios compared to Brightfield.`;
  }

  if (q.includes("mitosis") || q.includes("spindle")) {
    return `### CellView AI Tutor • Mitotic Apparatus Highlight

During **Mitosis**, the cell undergoing division organizes chromosomes meticulously:

* **Spindle Fibers:** Made of **microtubules** (composed of α and β-tubulin heterodimers).
* **Kinetochores:** Protein complexes on chromosome centromeres where spindle fibers hook.
* **Separation Motor:** In **Anaphase**, motor proteins (Dyneins and Kinesins) pull the chromatids toward centrioles at the cell poles.
* **Imaging Tips:** Fluorescence gives you multi-color views where chromosomes are stained blue (DAPI) and tubulin microtubules are stained green (FITC), allowing physical tracing of division spindle alignment.`;
  }

  // Generic fallback response
  return `### CellView AI Tutor • Exploration Mode

Hello! I am your **CellView AI Tutor**. I'm currently running in **Local Education Database Mode**. 

Ask me anything about:
* **The difference between SEM and TEM**
* **Why the nucleus turns blue under DAPI fluorescent stain**
* **How Fluorescence Microscopy works**
* **Active components inside the Mitotic spindle**

*Undergraduate Tip: To unlock full semantic conversations with real-time adaptive Q&A, ensure your **GEMINI_API_KEY** is configured in AI Studio's sidebar panel.*`;
}


// Start Server Setup (Vite / Express Integration)
async function bootServer() {
  // Vite developer environment check
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite integration...");
    
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CellView Server successfully running on http://0.0.0.0:${PORT}`);
  });
}

bootServer();
