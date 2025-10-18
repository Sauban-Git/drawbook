import express from "express";
import dotenv from "dotenv";
import { notesRouter } from "./routes/notes.js";
import { usersRouter } from "./routes/users.js";
dotenv.config();
export const app = express();
app.use(express.json());
app.use("/users", usersRouter);
app.use("/notes", notesRouter);
//# sourceMappingURL=app.js.map