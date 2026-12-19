const formmodel = require("../model/formmodel");

async function consultationform(req, res) {
  try {
    const { name, companyname, email, phone, industry, serviceofinterest, message } = req.body || {};
    const required = [name, companyname, email, phone, industry, serviceofinterest, message];
    if (required.some((value) => typeof value !== "string" || !value.trim())) {
      return res.status(400).json({ message: "Please complete all required fields." });
    }
    if (name.length > 120 || companyname.length > 160 || industry.length > 120 ||
        serviceofinterest.length > 120 || message.length > 3000) {
      return res.status(400).json({ message: "One or more fields exceed the permitted length." });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: "Invalid email address." });
    }
    const normalizedPhone = phone.replace(/[\s()-]/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(normalizedPhone)) {
      return res.status(400).json({ message: "Invalid phone number." });
    }

    const record = await formmodel.create({
      name: name.trim(),
      companyname: companyname.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      industry: industry.trim(),
      serviceofinterest: serviceofinterest.trim(),
      message: message.trim()
    });
    return res.status(201).json({ message: "Message sent successfully.", id: record._id });
  } catch (error) {
    console.error("Consultation submission failed:", error.message);
    return res.status(500).json({ message: "Unable to submit the form. Please try again later." });
  }
}

async function getconsultationform(req, res) {
  try {
    const records = await formmodel.find({}).sort({ createdAt: -1 }).limit(500).lean();
    return res.status(200).json({ message: "Forms fetched successfully.", count: records.length, data: records });
  } catch (error) {
    console.error("Consultation retrieval failed:", error.message);
    return res.status(500).json({ message: "Unable to retrieve consultation records." });
  }
}

module.exports = { consultationform, getconsultationform };
