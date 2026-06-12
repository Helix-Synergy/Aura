const express = require("express");
const router = express.Router();
const { incrementVisitor, getVisitorCount } = require("../controller/visitorController");

router.post("/increment", incrementVisitor);
router.get("/count", getVisitorCount);

module.exports = router;
