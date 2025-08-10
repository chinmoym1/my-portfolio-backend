const API_KEY = process.env.API_KEY;

exports.authenticate = (req, res, next) => {
  const apiKeyFromHeader = req.headers['x-api-key'];

  if (!apiKeyFromHeader || apiKeyFromHeader !== API_KEY) {
    return res.status(401).json({ message: 'Unauthorized: Invalid API Key' });
  }
  next(); // If the key is correct, proceed to the next function (the route handler)
};