import express, { Application, Request, Response } from "express";

const app: Application = express();

// middleware injections
app.use(express.json());

// router injections
app.get("/", (req: Request, res: Response) => {
  res.set(["Content-Type", "application/json"]);
  res.status(200).json({ message: "Server is live!" });
});
 

export default app;
