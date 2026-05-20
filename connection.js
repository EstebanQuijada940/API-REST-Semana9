// ============================================================
// db/connection.js
// Módulo de conexión a MySQL usando pool de conexiones
// Se usa mysql2/promise para soporte async/await limpio
// ============================================================

const mysql = require('mysql2/promise');

// Creamos un pool en lugar de una única conexión para mejorar
// rendimiento y tolerancia a fallos en peticiones concurrentes
const pool = mysql.createPool({
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME     || 'sistema_clientes',
    waitForConnections: true,  // Encola peticiones cuando no hay conexiones libres
    connectionLimit: 10,       // Máximo de conexiones simultáneas en el pool
    queueLimit: 0              // Sin límite en la cola de espera
});

// Verificar la conexión al iniciar
(async () => {
    try {
        const conn = await pool.getConnection();
        console.log('✅ Conexión a MySQL establecida correctamente');
        conn.release(); // Devolver la conexión al pool
    } catch (err) {
        console.error('❌ Error al conectar con MySQL:', err.message);
        process.exit(1); // Terminar si no hay BD disponible
    }
})();

module.exports = pool;
