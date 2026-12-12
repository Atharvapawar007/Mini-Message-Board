import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

import indexRouter from "./routes/indexRouter.js";
import newMessageRouter from "./routes/newMessageRouter.js";

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Parse HTML form submissions and serve CSS/static assets.
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/new", newMessageRouter);

app.use((req, res) => {
    res.status(404).render("404", { currentPage: "" });
});

app.listen(PORT, () => {
    console.log(`Message Board is running at http://localhost:${PORT}`);
});
