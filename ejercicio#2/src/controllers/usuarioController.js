const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const usuario = await Usuario.findOne({ where: { username } });
  if (!usuario) return res.status(400).json({ mensaje: 'Usuario o contraseña incorrectos' });
  const valido = await bcrypt.compare(password, usuario.password);
  if (!valido) return res.status(400).json({ mensaje: 'Usuario o contraseña incorrectos' });
  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
};
