const express = require('express');
const router = express.Router();
const { createContact, getContacts } = require('../controllers/contactController');

// POST /api/contact -> submit a new message
router.post('/', createContact);

// GET /api/contact -> list all messages (handy for you to check submissions)
router.get('/', getContacts);

module.exports = router;
