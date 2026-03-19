const { System } = require('../models');

exports.createSystem = async (req, res) => {
  try {
    const system = await System.create(req.body);
    res.status(201).json(system);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getSystem = async (req, res) => {
  try {
    const system = await System.findAll();
    res.status(200).json(system);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
