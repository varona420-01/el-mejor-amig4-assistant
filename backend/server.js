const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware configuration
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/translate', require('./routes/translate'));  // Translation routes
app.use('/api/chat', require('./routes/chat'));            // Chat routes
app.use('/api/auth', require('./routes/auth'));            // Authentication routes

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
