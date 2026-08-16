const Contact = require('../models/Contact');

// @desc    Save a new contact form submission
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic presence check before hitting the database.
    // Mongoose schema validation below handles format/length rules.
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields: name, email, subject, and message.',
      });
    }

    const contact = await Contact.create({ name, email, subject, message });

    return res.status(201).json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you soon.",
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    // Mongoose validation errors (bad email format, too short, etc.)
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ success: false, message: messages.join(' ') });
    }

    console.error('Error saving contact message:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again later.',
    });
  }
};

// @desc    Get all contact submissions (useful for an admin view later)
// @route   GET /api/contact
// @access  Public (consider protecting this route before deploying)
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    console.error('Error fetching contact messages:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to fetch messages.' });
  }
};

module.exports = { createContact, getContacts };
