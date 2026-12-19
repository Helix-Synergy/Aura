const express = require("express");
const { consultationform, getconsultationform } = require("../controller/formcontroller");
const requireAdmin = require("../middleware/requireAdmin");
const router = express.Router();

router.post("/consultation", consultationform);
router.get("/getform", requireAdmin, getconsultationform);

module.exports = router;
