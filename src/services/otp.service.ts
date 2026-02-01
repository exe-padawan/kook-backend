import bcrypt from 'bcrypt';
import { prisma } from '../db/prisma';
import { generateOTP } from '../utils/otp';

export async function requestOtp(phone: string): Promise<{ success: boolean }> {
  try {
    const otp = generateOTP();

    const hashedOtp = await bcrypt.hash(otp, 10);

    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await prisma.otpRequest.create({
      data: {
        phone,
        hashedOtp,
        expiresAt,
        attempts: 0,
        used: false,
      },
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    throw error;
  }
}