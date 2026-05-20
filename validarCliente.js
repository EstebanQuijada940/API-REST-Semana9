// ============================================================
// middlewares/validarCliente.js
// Middleware de validación para la entidad cliente
// Previene datos inválidos antes de llegar al controlador
// ============================================================

/**
 * Valida los campos requeridos al crear un cliente (POST).
 * Verifica que nombre, email y telefono estén presentes y sean válidos.
 */
const validarCrearCliente = (req, res, next) => {
    const { nombre, email, telefono } = req.body;
    const errores = [];

    // --- Validar nombre ---
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 2) {
        errores.push('El campo "nombre" es obligatorio y debe tener al menos 2 caracteres.');
    }

    // --- Validar email con expresión regular simple ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
        errores.push('El campo "email" es obligatorio y debe tener un formato válido.');
    }

    // --- Validar teléfono: solo números, espacios, + y guiones ---
    const telefonoRegex = /^[0-9+\-\s]{6,20}$/;
    if (!telefono || !telefonoRegex.test(telefono.trim())) {
        errores.push('El campo "telefono" es obligatorio (6-20 caracteres, solo dígitos, +, - o espacios).');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'Datos de entrada inválidos.',
            errores
        });
    }

    next();
};

/**
 * Valida los campos al actualizar un cliente (PUT).
 * Al menos uno de los campos debe estar presente.
 */
const validarActualizarCliente = (req, res, next) => {
    const { nombre, email, telefono } = req.body;
    const errores = [];

    // Verificar que venga al menos un campo a actualizar
    if (!nombre && !email && !telefono) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'Debes enviar al menos un campo para actualizar (nombre, email o telefono).'
        });
    }

    // Validar email si viene incluido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email.trim())) {
        errores.push('El campo "email" no tiene un formato válido.');
    }

    // Validar nombre si viene incluido
    if (nombre && nombre.trim().length < 2) {
        errores.push('El campo "nombre" debe tener al menos 2 caracteres.');
    }

    // Validar teléfono si viene incluido
    const telefonoRegex = /^[0-9+\-\s]{6,20}$/;
    if (telefono && !telefonoRegex.test(telefono.trim())) {
        errores.push('El campo "telefono" no tiene un formato válido.');
    }

    if (errores.length > 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'Datos de entrada inválidos.',
            errores
        });
    }

    next();
};

module.exports = { validarCrearCliente, validarActualizarCliente };
