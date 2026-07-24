const express = require("express");

const app = express();

app.use(express.json());

// Starter-only endpoint so the team can confirm Express starts.
// TODO(member-2): remove this endpoint after implementing the required routes.
app.get("/starter", (_request, response) => {
  response.json({
    message: "Express starter is running",
    nextStep: "Implement the required API routes",
  });
});

// TODO(member-2): configure CORS.
// TODO(member-2): mount route modules.
// TODO(member-2): add not-found and error-handling middleware.

module.exports = app;
