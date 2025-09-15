import { testData } from "../controller/espData.controller.js";
import { Router } from "express";

const router = Router();

router.route("/data").post(testData);

export default router;
