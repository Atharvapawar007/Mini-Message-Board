import { Router } from "express";
import messages from "../models/messages.js";

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
    res.render("index", {
        messages,
        currentPage: "home",
    });
});

// Display one message using its unique ID.
indexRouter.get("/messages/:messageId", (req, res) => {
    const message = messages.find((item) => item.id === req.params.messageId);

    if (!message) {
        return res.status(404).render("404", { currentPage: "" });
    }

    return res.render("message", {
        message,
        currentPage: "home",
    });
});

export default indexRouter;
