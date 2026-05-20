// ============================================================
// controllers/clienteController.js
// Controlador CRUD para la entidad cliente
// Todas las consultas usan sentencias preparadas (?) para
// prevenir inyección SQL — nunca se concatena input del usuario
// ============================================================

const pool = require('../db/connection');

// ─── GET /api/clientes ─────────────────────────────────────
// Retorna todos los clientes ordenados por fecha de creación
const obtenerTodos = async (req, res) => {
    try {
        const [rows] = await pool.execute(
            'SELECT id_cliente, nombre, email, telefono, created_at FROM cliente ORDER BY created_at DESC'
        );

        res.status(200).json({
            status: 'ok',
            total: rows.length,
            datos: rows
        });
    } catch (error) {
        console.error('[GET /clientes]', error.message);
        res.status(500).json({
            status: 'error',
            mensaje: 'Error interno al obtener los clientes.'
        });
    }
};

// ─── GET /api/clientes/:id ─────────────────────────────────
// Retorna un cliente específico por su ID
const obtenerPorId = async (req, res) => {
    const { id } = req.params;

    // Validar que el ID sea un número entero positivo
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'El ID debe ser un número entero positivo.'
        });
    }

    try {
        const [rows] = await pool.execute(
            'SELECT id_cliente, nombre, email, telefono, created_at FROM cliente WHERE id_cliente = ?',
            [id]  // Parámetro seguro — no hay concatenación de strings
        );

        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                mensaje: `No se encontró un cliente con ID ${id}.`
            });
        }

        res.status(200).json({
            status: 'ok',
            datos: rows[0]
        });
    } catch (error) {
        console.error('[GET /clientes/:id]', error.message);
        res.status(500).json({
            status: 'error',
            mensaje: 'Error interno al obtener el cliente.'
        });
    }
};

// ─── POST /api/clientes ────────────────────────────────────
// Crea un nuevo cliente. Retorna 409 si el email ya existe.
const crear = async (req, res) => {
    const { nombre, email, telefono } = req.body;

    try {
        const [result] = await pool.execute(
            'INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)',
            [nombre.trim(), email.trim().toLowerCase(), telefono.trim()]
        );

        res.status(201).json({
            status: 'ok',
            mensaje: 'Cliente creado exitosamente.',
            datos: {
                id_cliente: result.insertId,
                nombre: nombre.trim(),
                email: email.trim().toLowerCase(),
                telefono: telefono.trim()
            }
        });
    } catch (error) {
        // Código 1062 → violación de UNIQUE (email duplicado)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                status: 'error',
                mensaje: `El email "${email}" ya está registrado.`
            });
        }
        console.error('[POST /clientes]', error.message);
        res.status(500).json({
            status: 'error',
            mensaje: 'Error interno al crear el cliente.'
        });
    }
};

// ─── PUT /api/clientes/:id ─────────────────────────────────
// Actualiza parcialmente un cliente (solo los campos enviados)
const actualizar = async (req, res) => {
    const { id } = req.params;
    const { nombre, email, telefono } = req.body;

    // Validar ID
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'El ID debe ser un número entero positivo.'
        });
    }

    try {
        // Verificar que el cliente exista antes de actualizar
        const [existe] = await pool.execute(
            'SELECT id_cliente FROM cliente WHERE id_cliente = ?',
            [id]
        );

        if (existe.length === 0) {
            return res.status(404).json({
                status: 'error',
                mensaje: `No se encontró un cliente con ID ${id}.`
            });
        }

        // Construir la consulta dinámicamente solo con los campos enviados
        // Esto permite actualización parcial (PATCH-style) con método PUT
        const campos = [];
        const valores = [];

        if (nombre) { campos.push('nombre = ?');   valores.push(nombre.trim()); }
        if (email)  { campos.push('email = ?');    valores.push(email.trim().toLowerCase()); }
        if (telefono) { campos.push('telefono = ?'); valores.push(telefono.trim()); }

        valores.push(id); // WHERE id_cliente = ?

        await pool.execute(
            `UPDATE cliente SET ${campos.join(', ')} WHERE id_cliente = ?`,
            valores
        );

        // Retornar el registro actualizado
        const [actualizado] = await pool.execute(
            'SELECT id_cliente, nombre, email, telefono, created_at FROM cliente WHERE id_cliente = ?',
            [id]
        );

        res.status(200).json({
            status: 'ok',
            mensaje: 'Cliente actualizado exitosamente.',
            datos: actualizado[0]
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                status: 'error',
                mensaje: `El email "${email}" ya pertenece a otro cliente.`
            });
        }
        console.error('[PUT /clientes/:id]', error.message);
        res.status(500).json({
            status: 'error',
            mensaje: 'Error interno al actualizar el cliente.'
        });
    }
};

// ─── DELETE /api/clientes/:id ──────────────────────────────
// Elimina un cliente por su ID
const eliminar = async (req, res) => {
    const { id } = req.params;

    // Validar ID
    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            status: 'error',
            mensaje: 'El ID debe ser un número entero positivo.'
        });
    }

    try {
        const [result] = await pool.execute(
            'DELETE FROM cliente WHERE id_cliente = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                mensaje: `No se encontró un cliente con ID ${id}.`
            });
        }

        res.status(200).json({
            status: 'ok',
            mensaje: `Cliente con ID ${id} eliminado exitosamente.`
        });
    } catch (error) {
        console.error('[DELETE /clientes/:id]', error.message);
        res.status(500).json({
            status: 'error',
            mensaje: 'Error interno al eliminar el cliente.'
        });
    }
};

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };
