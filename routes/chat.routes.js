const express =
  require('express');

const router =
  express.Router();

const {
  chat,
} = require(
  '../controllers/chat.controller'
);

const {
  authenticate,
  customerOnly,
} = require(
  '../middlewares/auth.middleware'
);

// =========================
// CUSTOMER AI CHAT
// =========================

router.post(
  '/',
  authenticate,
  customerOnly,
  chat
);

module.exports =
  router;