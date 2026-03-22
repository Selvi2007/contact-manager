import express from 'express';
const router = express.Router();

// CREATE CONTACT
router.post('/', (req, res) => {
  const { name, email, phone } = req.body;

  // simple validation
  if (!name || !email || !phone) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newContact = {
    id: Date.now(),
    name,
    email,
    phone
  };

  res.status(201).json({
    message: "Contact created successfully",
    data: newContact
  });
});

export default router;