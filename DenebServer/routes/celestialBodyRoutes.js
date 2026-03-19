const express = require('express');
const { createCelestialBody, getCelestialBodies, getCelestialBodyById } = require('../controllers/celestialBodyController');

const router = express.Router();

const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('image'), createCelestialBody);
router.get('/', getCelestialBodies);
router.get('/:id', getCelestialBodyById);

module.exports = router;
