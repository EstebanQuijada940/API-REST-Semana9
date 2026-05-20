// ============================================================
// server.js — Punto de entrada principal de la API REST
// CIB302 – Taller de Plataformas Web – Semana 9
// ============================================================

const express = require('express');
const cors    = require('cors');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares globales ──────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ─── Rutas de la API ───────────────────────────────────────
app.use('/api/clientes', require('./routes/clienteRoutes'));

// ─── Ruta raíz informativa ─────────────────────────────────
app.get('/api', (req, res) => {
    res.status(200).json({
        status: 'ok',
        mensaje: 'API REST – Sistema de Clientes',
        version: '1.0.0',
        endpoints: {
            'GET    /api/clientes':     'Listar todos los clientes',
            'GET    /api/clientes/:id': 'Obtener cliente por ID',
            'POST   /api/clientes':     'Crear nuevo cliente',
            'PUT    /api/clientes/:id': 'Actualizar cliente por ID',
            'DELETE /api/clientes/:id': 'Eliminar cliente por ID'
        }
    });
});

// ─── Manejo de rutas no encontradas (404) ─────────────────
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        mensaje: `Ruta "${req.method} ${req.originalUrl}" no encontrada.`
    });
});

// ─── Manejador de errores global (500) ────────────────────
app.use((err, req, res, next) => {
    console.error('Error no controlado:', err);
    res.status(500).json({ status: 'error', mensaje: 'Error interno del servidor.' });
});

// ─── Iniciar servidor ──────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor en http://localhost:${PORT}`);
    console.log(`📋 Endpoints: http://localhost:${PORT}/api`);
    console.log(`🖥️  Frontend:  http://localhost:${PORT}\n`);
});