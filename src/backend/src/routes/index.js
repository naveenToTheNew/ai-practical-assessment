'use strict';

const express = require('express');
const c = require('../controllers');

const router = express.Router();

router.get('/users', c.listUsers);

router.get('/tickets', c.listTickets);
router.post('/tickets', c.createTicket);
router.get('/tickets/:id', c.getTicket);
router.patch('/tickets/:id', c.updateTicket);
router.post('/tickets/:id/status', c.changeStatus);

router.get('/tickets/:id/comments', c.listComments);
router.post('/tickets/:id/comments', c.addComment);

module.exports = router;
