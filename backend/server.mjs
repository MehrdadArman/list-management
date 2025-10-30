import jsonServer from "json-server";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import { v4 as uuidv4 } from "uuid";

// Get __dirname in ES module
const __dirname = dirname(fileURLToPath(import.meta.url));

const server = jsonServer.create();
const middlewares = jsonServer.defaults();
const router = jsonServer.router(join(__dirname, "db.json"));
const port = 3000;

// Middleware setup
server.use(middlewares);
server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: true }));

// Get all items
server.get("/items", (req, res) => {
  const db = router.db;
  const items = db.get("items").value();
  res.jsonp(items);
});

server.post("/items", async (req, res) => {
  const { title, subtitle } = req.body;
  if (!title || !subtitle) {
    return res.status(400).json({ error: "Title and subtitle are required" });
  }

  const db = router.db;
  const newItem = {
    id: uuidv4(),
    title,
    subtitle,
    dateCreated: new Date().toISOString(),
  };
  await db.get("items").push(newItem).write();
  res.status(201).json(newItem);
});

// Delete item
server.delete("/items/:id", (req, res) => {
  const { id } = req.params;
  const db = router.db;

  const item = db.get("items").find({ id }).value();
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  db.get("items").remove({ id }).write();

  res.status(200).json({ id });
});

// Update item
server.put("/items/:id", (req, res) => {
  const { id } = req.params;
  const db = router.db;
  const { title, subtitle } = req.body;

  const item = db.get("items").find({ id }).value();
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }

  const updatedItem = {
    ...item,
    title: typeof title !== "undefined" ? title : item.title,
    subtitle: typeof subtitle !== "undefined" ? subtitle : item.subtitle,
  };

  db.get("items").find({ id }).assign(updatedItem).write();
  res.jsonp(updatedItem);
});

// -------------------------------
// Default router (mounted under /api to avoid conflicts)
// -------------------------------
server.use("/", router);

// -------------------------------
// Start server
// -------------------------------
server.listen(port, () => {
  console.log(`✅ JSON Server is running on http://localhost:${port}`);
  console.log(`ℹ️  Default routes available at http://localhost:${port}`);
});
