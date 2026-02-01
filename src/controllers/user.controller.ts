import { Request, Response } from "express";
import { prisma } from "../db/prisma";

export async function getMe(req: any, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
  });

  if (!user) return res.status(404).json({ message: "User not found" });

  return res.json(user);
}
