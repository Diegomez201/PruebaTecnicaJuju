const Libro = require('../models/Libro');

exports.listarLibros = async (req, res) => {
  const libros = await Libro.findAll();
  res.json(libros);
};

exports.obtenerLibro = async (req, res) => {
  const libro = await Libro.findByPk(req.params.id);
  if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
  res.json(libro);
};

exports.crearLibro = async (req, res) => {
  const libro = await Libro.create(req.body);
  res.status(201).json(libro);
};

exports.actualizarLibro = async (req, res) => {
  const libro = await Libro.findByPk(req.params.id);
  if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
  await libro.update(req.body);
  res.json(libro);
};

exports.eliminarLibro = async (req, res) => {
  const libro = await Libro.findByPk(req.params.id);
  if (!libro) return res.status(404).json({ mensaje: 'Libro no encontrado' });
  await libro.destroy();
  res.json({ mensaje: 'Libro eliminado' });
};
