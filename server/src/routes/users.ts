import { type Request, type Response, Router } from "express";
const router = Router();

router.get("/", (req: Request, res: Response) => {
  console.log("Hitted user get!");
  res.status(200).json({
    message: "user api with get",
  });
});

export { router as usersRouter };
