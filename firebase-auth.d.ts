declare module 'firebase/auth' {
    interface User {
      updateProfile(profile: { displayName?: string | null; photoURL?: string | null }): Promise<void>;
      updateEmail(newEmail: string): Promise<void>;
    }
  }