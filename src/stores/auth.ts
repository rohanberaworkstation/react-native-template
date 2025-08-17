import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { create } from 'zustand';
import {
  AuthUser,
  SignInInputDTO,
  SignUpInputDTO,
  UserProfile,
} from '~/schemas/user';

type AuthState = {
  loading: boolean;
  success: boolean;
  error: string | undefined;
  isSignedIn: boolean;
  authUser: AuthUser | null;
  userPofile: UserProfile | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, username: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  subscribeToAuthChanges: () => () => void;
};

export const authStore = create<AuthState>(set => ({
  loading: false,
  success: false,
  error: undefined,
  isSignedIn: false,
  authUser: null,
  userPofile: null,

  signIn: async (email, password) => {
    set({ loading: true, success: false, error: undefined });
    try {
      const { success, error } = await SignInInputDTO.safeParseAsync({
        email,
        password,
      });
      if (!success) throw new Error(error.message);

      const { user: authUser } = await auth().signInWithEmailAndPassword(
        email,
        password,
      );
      set({ isSignedIn: true, authUser, success: true });
    } catch (error: unknown) {
      const authError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
      set({ error: authError.message.replace(/\[.*?\]/g, '') });
    } finally {
      set({ loading: false });
    }
  },

  signUp: async (email, username, password) => {
    let authUser: AuthUser | null = null;
    set({ loading: true, success: false, error: undefined });
    try {
      const { success, error } = await SignUpInputDTO.safeParseAsync({
        email,
        password,
        username,
      });
      if (!success) throw new Error(error.message);

      authUser = (await auth().createUserWithEmailAndPassword(email, password))
        .user;

      await firestore().collection('users').doc(authUser.uid).set({
        username,
        email,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      set({ authUser, userPofile: { email, username } });
    } catch (error) {
      if (authUser) {
        await authUser.delete();
        set({ authUser: null, userPofile: null });
      }
      const authError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
      set({ error: authError.message.replace(/\[.*?\]/g, '') });
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    set({ loading: true, success: false, error: undefined });
    try {
      await auth().signOut();
      set({ authUser: null, isSignedIn: false, success: true });
    } catch (error) {
      const authError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
      set({ error: authError.message.replace(/\[.*?\]/g, '') });
    } finally {
      set({ loading: false });
    }
  },

  subscribeToAuthChanges: () => {
    return auth().onAuthStateChanged(async authUser => {
      if (authUser) {
        set({ loading: true, success: false, error: undefined });
        try {
          const doc = await firestore()
            .collection('users')
            .doc(authUser.uid)
            .get();
          const userPofile = doc.exists() ? (doc.data() as UserProfile) : null;

          if (!userPofile) {
            throw new Error(
              'Authentiaction failed please try to sign in again',
            );
          }

          set({
            authUser,
            userPofile,
            isSignedIn: true,
          });
        } catch (error) {
          const authError = error as FirebaseAuthTypes.NativeFirebaseAuthError;
          set({
            authUser: null,
            userPofile: null,
            isSignedIn: false,
            error: authError.message.replace(/\[.*?\]/g, ''),
          });
        } finally {
          set({ loading: false });
        }
      }
    });
  },
}));
