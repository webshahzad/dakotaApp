import {useEffect, useState} from 'react';
import {auth} from '../fireBaseConfig/fireBaseConfig';
import {UserAuth} from '../screens/Auth/interface';

export const useAuthStatus = () => {
  const [authUser, setAuthUser] = useState({} as UserAuth);

  useEffect(() => {
    const authUserProfile = auth.onAuthStateChanged((user: any) => {
      setAuthUser(user);
    });

    return () => authUserProfile();
  }, []);
  return authUser;
};
