// // backend/server.js
// import express from "express";
// import cors from "cors";
// import bodyParser from "body-parser";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";

// const app = express();
// const PORT = 5000;

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Temporary in-memory store
// const users = [];
// const todos = {};

// // Secret key for JWT
// const SECRET = "supersecretkey";

// // -------------------- ROUTES --------------------

// // Signup
// app.post("/signup", async (req, res) => {
//   const { email, password } = req.body;

//   if (users.find(user => user.email === email)) {
//     return res.status(400).json({ message: "Email already exists" });
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);
//   users.push({ email, password: hashedPassword });
//   todos[email] = []; // initialize todo list for this user

//   res.json({ message: "User created successfully" });
// });

// // Login
// app.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = users.find(u => u.email === email);

//   if (!user) return res.status(400).json({ message: "Invalid credentials" });

//   const valid = await bcrypt.compare(password, user.password);
//   if (!valid) return res.status(400).json({ message: "Invalid credentials" });

//   const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
//   res.json({ token, email });
// });

// // Middleware to protect routes
// const authMiddleware = (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "Unauthorized" });

//   try {
//     const decoded = jwt.verify(token, SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };

// // Get todos
// app.get("/todos", authMiddleware, (req, res) => {
//   const userTodos = todos[req.user.email] || [];
//   res.json(userTodos);
// });

// // Add todo
// app.post("/todos", authMiddleware, (req, res) => {
//   const { text } = req.body;
//   if (!text) return res.status(400).json({ message: "Text is required" });

//   const newTodo = { text, completed: false, createdAt: new Date() };
//   todos[req.user.email].push(newTodo);
//   res.json(newTodo);
// });

// // Update todo
// app.put("/todos/:index", authMiddleware, (req, res) => {
//   const { index } = req.params;
//   const { text, completed } = req.body;
//   const userTodos = todos[req.user.email];

//   if (!userTodos[index]) return res.status(404).json({ message: "Todo not found" });

//   if (text !== undefined) userTodos[index].text = text;
//   if (completed !== undefined) userTodos[index].completed = completed;

//   res.json(userTodos[index]);
// });

// // Delete todo
// app.delete("/todos/:index", authMiddleware, (req, res) => {
//   const { index } = req.params;
//   const userTodos = todos[req.user.email];

//   if (!userTodos[index]) return res.status(404).json({ message: "Todo not found" });

//   const deleted = userTodos.splice(index, 1);
//   res.json(deleted[0]);
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });