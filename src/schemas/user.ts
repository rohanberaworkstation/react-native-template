import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import z from 'zod';

export type AuthUser = FirebaseAuthTypes.User;

export type UserProfile = z.infer<typeof UserProfileEntity>;

export const UserProfileEntity = z.object({
  username: z.string(),
  email: z.email(),
});

export const SignUpInputDTO = z.object({
  email: z.email(),
  username: z
    .string()
    .min(3, { message: 'Username must contain atleat 3 characters' }),
  password: z
    .string()
    .min(8, { message: 'Password must contain atleat 8 characters' }),
});

export const SignInInputDTO = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, { message: 'Password must contain atleat 8 characters' }),
});
