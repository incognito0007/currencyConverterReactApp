import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.get("/:base", async (req, res) => {
  const { base } = req.params;

  try {
    const response = await fetch(`${process.env.API_URL}/${base}`);

    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch rates" });
  }
});

export default router;
