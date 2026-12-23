import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoute from "./modules/auth/auth.routes.js";
import poolingRoute from "./modules/pooling/pooling.routes.js"
import path from "path";

const app = express();
app.use(
  cors({
    origin: `${process.env.FRONTEND_URL}`,
    credentials: true,
  }),
);
app.use(express.json({limit:"50kb"}));
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());


app.use("/api/auth",authRoute);
app.use("/api/pooling",poolingRoute);
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
  });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = statusCode < 500 ? err.message : "Internal Server Error";

  console.error("Error:", err.message); // helpful for debugging

  res.status(statusCode).json({
    success: false,
    message,
  });
});
export default app;