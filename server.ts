
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Logging middleware and Headers for Pi Browser
  app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url}`);
    console.log(`[Request Headers] Host: ${req.headers.host}, Origin: ${req.headers.origin}, Referer: ${req.headers.referer}`);
    
    // Allow embedding for Pi Browser
    res.setHeader("Content-Security-Policy", "frame-ancestors * https://minepi.com https://*.minepi.com");
    res.setHeader("X-Frame-Options", "ALLOWALL");
    next();
  });

  // API Routes
  app.post("/api/auth/pi", async (req, res) => {
    const { accessToken } = req.body;
    
    if (!accessToken) {
      return res.status(400).json({ error: "Access token is required" });
    }

    try {
      console.log("[Backend] Verifying Pi access token...");
      
      // Rule: Validate by calling GET https://api.minepi.com/v2/me
      const response = await fetch("https://api.minepi.com/v2/me", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Pi API returned ${response.status}`);
      }

      const piUser = await response.json();
      console.log(`[Backend] Verified user: ${piUser.username}`);

      // In a real app, you'd establish a session (JWT, etc.) here.
      // For now, we'll return the user info.
      res.json({
        success: true,
        user: {
          uid: piUser.uid,
          username: piUser.username
        }
      });
    } catch (error) {
      console.error("[Backend] Pi Auth Error:", error);
      res.status(401).json({ error: "Invalid access token or verification failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
