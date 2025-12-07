import jwt from 'jsonwebtoken';

export function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: 'token requerido' });

  const [type, token] = header.split(' ');
  if (type.toLowerCase() !== 'bearer' || !token)
    return res.status(401).json({ message: 'token inválido o mal formado' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'changeme');
    req.userId = payload.id;
    next();
  } catch {
    return res.status(401).json({ message: 'token invalido' });
  }
}
