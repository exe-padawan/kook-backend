import bcrypt from "bcrypt";
import { prisma } from "../db/prisma";
import { generateToken } from "../utils/jwt";

export async function verifyOtp(phone: string, otp: string) {
  return prisma.$transaction(async (tx) => {
    const otpRecord = await tx.otpRequest.findFirst({
      where: {
        phone,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRecord) throw new Error("OTP expired or not found");

    const match = await bcrypt.compare(otp, otpRecord.hashedOtp);
    if (!match) throw new Error("Invalid OTP");

    await tx.otpRequest.update({
      where: { id: otpRecord.id },
      data: { used: true },
    });

    let user = await tx.user.findUnique({ where: { phone } });

    if (!user) {
      user = await tx.user.create({
        data: { phone },
      });
    }

    const token = generateToken(user.id);

    return { token, user };
  });
}
