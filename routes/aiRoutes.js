const express = require("express");

const router = express.Router();

router.post("/analyze", async (req, res) => {

  try {

    const { description } = req.body;

    let priority = "Low";
    let department = "General Department";

    if (
      description.toLowerCase().includes("electricity")
    ) {
      priority = "High";
      department = "Electricity Department";
    }

    if (
      description.toLowerCase().includes("water")
    ) {
      department = "Water Department";
    }

    if (
      description.toLowerCase().includes("garbage")
    ) {
      department = "Sanitation Department";
    }

    const summary =
      description.substring(0, 50);

    const responseMessage =
      "Your complaint has been received successfully.";

    res.json({
      priority,
      department,
      summary,
      responseMessage
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      msg: "AI analysis failed"
    });

  }

});

module.exports = router;