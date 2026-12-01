'use strict';

const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tag');

router.get('/tags/:name', tagController.getTagByName);

module.exports = router;
