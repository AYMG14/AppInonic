const { CelestialBody } = require('../models');


exports.createCelestialBody = async (req, res) => {
  try {
    const { name, type, nature, size, distanceFromEarth, description, systemId, image } = req.body;
    
    if (!image) {
      return res.status(400).json({ error: 'Image is required' });
    }

    // Crear el cuerpo celeste con la imagen en base64
    const celestialBody = await CelestialBody.create({
      name,
      type,
      nature,
      size,
      distanceFromEarth,
      description,
      systemId,
      image, // Aquí almacenamos directamente la imagen en base64
    });

    res.status(201).json(celestialBody);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.getCelestialBodies = async (req, res) => {
  try {
    const celestialBodies = await CelestialBody.findAll({ where: { systemId: req.query.systemId } });
    res.status(200).json(celestialBodies);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCelestialBodyById = async (req, res) => {
  try {
    const celestialBody = await CelestialBody.findByPk(req.params.id);
    if (celestialBody) {
      res.status(200).json(celestialBody);
    } else {
      res.status(404).json({ error: 'Celestial body not found' });
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
