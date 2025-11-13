'use client';
import {
  Auth,
  signInWithPopup,
  signInWithRedirect,
  GoogleAuthProvider,
  getRedirectResult,
  UserCredential
} from 'firebase/auth';

/**
 * Initiates Google Sign-In using popup (preferred) with redirect fallback
 */
export async function initiateGoogleSignIn(authInstance: Auth): Promise<UserCredential | null> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({
    prompt: 'select_account'
  });

  try {
    // Try popup first (better UX on desktop)
    const result = await signInWithPopup(authInstance, provider);
    return result;
  } catch (error: any) {
    // If popup fails (blocked or mobile), fall back to redirect
    if (error.code === 'auth/popup-blocked' || error.code === 'auth/popup-closed-by-user') {
      console.log('Popup blocked, using redirect...');
      await signInWithRedirect(authInstance, provider);
      return null; // Result will be handled by getRedirectResult
    }
    throw error; // Re-throw other errors
  }
}

/**
 * Handles the result of the redirect operation
 */
export function handleRedirectResult(authInstance: Auth): Promise<UserCredential | null> {
  return getRedirectResult(authInstance);
}
