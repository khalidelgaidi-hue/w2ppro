const express = require("express");
const router = express.Router();

const {
  getAppliances,
  createAppliance,
  updateAppliance,
  deleteAppliance
} = require("./appliances.controller");

router.get("/", getAppliances);
router.post("/", createAppliance);
router.put("/:id", updateAppliance);
router.delete("/:id", deleteAppliance);

module.exports = router;
