import { useState, useEffect, useCallback } from 'react';
import {
  fetchCurrentUser,
  signUpUser,
  signInUser,
  signOutUser,
  deleteUserAccount,
} from '../services/apiClient';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCurrentUser()
      .then((current) => {
        if (active) setUser(current);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signUp = useCallback(async (credentials) => {
    const created = await signUpUser(credentials);
    setUser(created);
    return created;
  }, []);

  const signIn = useCallback(async (credentials) => {
    const authenticated = await signInUser(credentials);
    setUser(authenticated);
    return authenticated;
  }, []);

  const signOut = useCallback(async () => {
    await signOutUser();
    setUser(null);
  }, []);

  const deleteAccount = useCallback(async () => {
    await deleteUserAccount();
    setUser(null);
  }, []);

  return {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    deleteAccount,
  };
}
