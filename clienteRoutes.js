// ============================================================
// routes/clienteRoutes.js
// Define los endpoints CRUD para la entidad cliente
// ============================================================

const express = require('express');
const router  = express.Router();

const {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
} = require('../controllers/clienteController');

const {
    validarCrearCliente,
    validarActualizarCliente
} = require('../middlewares/validarCliente');

// ┌─────────────────────────────────────────────────────────┐
// │  RUTA              MÉTODO  DESCRIPCIÓN                  │
// │  /api/clientes     GET     Listar todos los clientes     │
// │  /api/clientes/:id GET     Obtener cliente por ID        │
// │  /api/clientes     POST    Crear nuevo cliente           │
// │  /api/clientes/:id PUT     Actualizar cliente por ID     │
// │  /api/clientes/:id DELETE  Eliminar cliente por ID       │
// └─────────────────────────────────────────────────────────┘

router.get('/',     obtenerTodos);
router.get('/:id',  obtenerPorId);
router.post('/',    validarCrearCliente,    crear);
router.put('/:id',  validarActualizarCliente, actualizar);
router.delete('/:id', eliminar);

module.exports = router;
