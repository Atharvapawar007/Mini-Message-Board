import { randomUUID } from "node:crypto";
import messages from "../models/messages.js";

function newMessageController(req, res) {
    const user = typeof req.body.user === "string" ? req.body.user.trim() : "";
    const text = typeof req.body.text === "string" ? req.body.text.trim() : "";

    if (!user || !text) {
        return res.status(400).render("form", {
            currentPage: "new",
            error: "Please enter both your name and a message.",
            values: { user, text },
        });
    }

    if (user.length > 40 || text.length > 1000) {
        return res.status(400).render("form", {
            currentPage: "new",
            error: "Your name must be 40 characters or fewer and your message 1,000 characters or fewer.",
            values: { user, text },
        });
    }

    messages.push({
        id: randomUUID(),
        user,
        text,
        addedAt: new Date() ,
    });

    return res.redirect("/");
}

export default newMessageController;
