import { createServer } from "http";
import next from "next";
import { readFile, stat } from "fs/promises";
import { join } from "path";

const port = parseInt(process.env.PORT || "3000", 10);
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

const UPLOAD_DIR = process.env.UPLOAD_DIR || join(process.cwd(), "upload");

// Serve static files from upload directory
async function serveUploadFile(req, res, filename) {
  try {
    // Security: Prevent directory traversal attacks
    if (filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid filename" }));
      return;
    }

    const filepath = join(UPLOAD_DIR, filename);

    // Check if file exists
    try {
      await stat(filepath);
    } catch {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "File not found" }));
      return;
    }

    // Read the file
    const fileBuffer = await readFile(filepath);

    // Determine content type based on file extension
    const ext = filename.split(".").pop()?.toLowerCase() || "";
    const contentTypeMap = {
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      gif: "image/gif",
      webp: "image/webp",
      svg: "image/svg+xml",
      pdf: "application/pdf",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      txt: "text/plain",
      zip: "application/zip",
      mp4: "video/mp4",
      mov: "video/quicktime",
      avi: "video/x-msvideo",
    };

    const contentType = contentTypeMap[ext] || "application/octet-stream";

    // Set headers for static file serving
    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Access-Control-Allow-Origin": "*",
      "Content-Length": fileBuffer.length,
    });

    res.end(fileBuffer);
  } catch (error) {
    console.error("File serving error:", error);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Failed to serve file" }));
  }
}

app.prepare().then(() => {
  createServer((req, res) => {
    // Handle upload directory static file serving
    if (req.url.startsWith("/upload/")) {
      const filename = req.url.slice(8); // Remove "/upload/" prefix
      serveUploadFile(req, res, filename);
      return;
    }

    // Handle all other requests with Next.js
    handle(req, res);
  }).listen(port);

  console.log(
    `> Server listening at http://localhost:${port} as ${
      dev ? "development" : process.env.NODE_ENV
    }`,
  );
  console.log(`> Upload directory: ${UPLOAD_DIR}`);
});
