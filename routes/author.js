'use strict';

const express = require('express');
const router = express.Router();
const authorController = require('../controllers/author');

router.get('/authors/count', authorController.getAuthorCount);
router.get('/authors', authorController.getAllAuthors);
router.get('/authors/:id', authorController.getAuthorById);
router.get('/author/:id', authorController.getAuthorById);

module.exports = router;