const express = require('express');
const bodyParser = require('body-parser');
const { sequelize } = require('./models');
const celestialBodyRoutes = require('./routes/celestialBodyRoutes');
const systemRoutes = require('./routes/systemRoutes');

const app = express();
const cors = require('cors');

app.use(cors());
app.use(bodyParser.json());

app.use('/celestialbody', celestialBodyRoutes);
app.use('/system', systemRoutes);

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => console.log('Error: ' + err));
