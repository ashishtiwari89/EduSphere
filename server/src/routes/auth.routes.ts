import { Router } from "express";
const router = Router();

router.post("/login", (req, res) => {
  res.json({ token: "jwt-token" });
});

export default router;
