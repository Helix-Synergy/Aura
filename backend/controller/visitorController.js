const VisitorModel = require("../model/visitorModel");

const incrementVisitor = async (req, res) => {
  try {
    let visitor = await VisitorModel.findOne();
    if (!visitor) {
      visitor = new VisitorModel({ count: 1000 });
    }
    
    visitor.count += 1;
    await visitor.save();

    res.status(200).json({ count: visitor.count });
  } catch (error) {
    console.error("Error updating visitor count:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getVisitorCount = async (req, res) => {
  try {
    let visitor = await VisitorModel.findOne();
    if (!visitor) {
      visitor = new VisitorModel({ count: 1000 });
      await visitor.save();
    }
    res.status(200).json({ count: visitor.count });
  } catch (error) {
    console.error("Error fetching visitor count:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { incrementVisitor, getVisitorCount };
