import { type Request, type Response, Router } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "List of all notes..",
  });
});

router.post("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "New note created..",
  });
});

export { router as notesRouter };
