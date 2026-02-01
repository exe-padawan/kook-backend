import { Request, Response } from 'express';
import { requestOtp } from '../services/otp.service';
import { verifyOtp } from '../services/auth.service';

export const requestOtpController = async (req: Request, res: Response) => {
  try {
    const { phone } = req.body;

    if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid phone number' });
    }

    await requestOtp(phone);

    return res.status(200).json({ success: true });
  } catch (error) {
  console.error(error); // 👈 prints REAL error
  return res.status(500).json({ success: false, error });
}

};

export const verifyOtpController = async (req: Request, res: Response) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid phone number' });
    }

    if (!otp || typeof otp !== 'string' || otp.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid OTP' });
    }

    const result = await verifyOtp(phone, otp);

    return res.status(200).json({ success: true, token: result.token, user: result.user });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to verify OTP';
    return res.status(400).json({ success: false, message });
  }
};
