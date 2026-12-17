// middleware/authMiddleware.js
// תפקיד: אימות בקשות נכנסות — בדיקה שה-header auth-key קיים ותקין
// אם האימות נכשל — מחזיר 401. אם הצליח — מעביר הלאה

const AUTH_KEY = process.env.AUTH_KEY ;

function authMiddleware(req, res, next) {
  // בקשת preflight (OPTIONS) נשלחת ע"י הדפדפן בלי כותרות מותאמות,
  // לכן אסור לדרוש בה auth-key — רק לאשר שה-origin והמתודות מותרות
  if (req.method === 'OPTIONS') {
    return next();
  }

  console.log('🔐 [auth-middleware] נכנסתי! בודק auth-key...');

  const authHeader = req.headers['auth-key'];

  if (!authHeader) {
    console.log('❌ [auth-middleware] חסר auth-key — דחייה');
    return res.status(401).json({
      success: false,
      error: 'Unauthorized — auth-key header is missing'
    });
  }

  if (authHeader !== AUTH_KEY) {
    console.log('❌ [auth-middleware] auth-key שגוי — דחייה');
    return res.status(401).json({
      success: false,
      error: 'Unauthorized — auth-key is invalid'
    });
  }

  console.log('✅ [auth-middleware] אושר! מעביר הלאה');
  next();
}

module.exports = authMiddleware;
