const express = require("express");
const Complaint = require("../models/Complaint");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  const complaint = new Complaint(req.body);
  await complaint.save();
  res.json(complaint);
});

router.get("/", auth, async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});

router.put("/:id", auth, async (req, res) => {
  const updated = await Complaint.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

router.get("/search/location", auth, async (req, res) => {
  const { location } = req.query;

  const results = await Complaint.find({
    location: {
      $regex: location,
      $options: "i"
    }
  });

  res.json(results);
});

module.exports = router;