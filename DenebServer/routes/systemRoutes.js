const express = require('express');
const { createSystem, getSystem } = require('../controllers/systemController');

const router = express.Router();

router.post('/', createSystem);
router.get('/', getSystem);

module.exports = router;
