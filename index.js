const express = require("express");
const { z } = require("zod");

const app = express();
const query = z.object({ name: z.string().max(50).default("world") });

app.get("/", (request, response) => {
  const result = query.safeParse(request.query);
  if (!result.success) return response.status(400).json({ error: "name must be text, 50 characters at most" });
  response.json({ hello: result.data.name });
});

app.listen(process.env.PORT || 3000);
