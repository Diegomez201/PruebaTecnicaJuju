const express = require('express');
const router = express.Router();
const libroCtrl = require('../controllers/libroController');
const auth = require('../middleware/auth');

router.get('/', libroCtrl.listarLibros);
router.get('/:id', libroCtrl.obtenerLibro);
router.post('/', auth, libroCtrl.crearLibro);
router.put('/:id', auth, libroCtrl.actualizarLibro);
router.delete('/:id', auth, libroCtrl.eliminarLibro);

module.exports = router;
