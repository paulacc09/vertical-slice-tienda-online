/**
 * Middleware Global de Manejo de Errores para Express.
 * 
 * Captura cualquier excepción lanzada desde cualquier Controller o Service de los slices,
 * garantizando que la API siempre retorne una respuesta JSON uniforme en el formato:
 * { "error": true, "mensaje": "..." }
 */
export const errorHandler = (err, req, res, next) => {
  console.error(`[Error Handler] ${req.method} ${req.url}:`, err.message || err);

  const status = err.status || err.statusCode || 500;
  const mensaje = err.message || 'Error interno del servidor.';

  res.status(status).json({
    error: true,
    mensaje
  });
};
