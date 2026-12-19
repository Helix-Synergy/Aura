const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const formRouter = require("./router/formrouter");
const visitorRouter = require("./router/visitorRouter");
const connectDB = require("./config/db");

const allowedOrigins = (process.env.ALLOWED_ORIGINS || (
  process.env.NODE_ENV === "production" ? "" : "http://localhost:5173,http://localhost:3000"
)).split(",").map((origin) => origin.trim()).filter(Boolean);

if (process.env.NODE_ENV === "production" && !allowedOrigins.length) {
  throw new Error("ALLOWED_ORIGINS must be configured in production.");
}

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-Admin-Api-Key"]
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/form", formRouter);
app.use("/api/visitor", visitorRouter);
app.get("/", (req, res) => res.send("Aura API is running."));

app.use((err, req, res, next) => {
  if (err && err.message === "Origin not allowed by CORS") return res.status(403).json({ message: "Origin not allowed." });
  console.error("Request error:", err.message);
  return res.status(500).json({ message: "Internal server error." });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Aura API is running on port ${PORT}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}
startServer();
