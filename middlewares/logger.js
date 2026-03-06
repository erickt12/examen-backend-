module.exports = (req, res, next) => {
    const fecha = new Date().toLocaleString();
    console.log(`[${fecha}] Petición recibida: ${req.method} en ${req.originalUrl}`);
    next(); 
};