import { Router } from "express";
import newMessageController from "../controllers/newMessageController.js";

const newMessageRouter = Router();

newMessageRouter.get("/", (req, res) => {
    res.render("form", {
        currentPage: "new",
        error: null,
        values: { user: "", text: "" },
    });
});

newMessageRouter.post("/", newMessageController);

export default newMessageRouter;
