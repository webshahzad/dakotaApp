import {useDispatch} from 'react-redux';
import {login} from '../../../redux/auth/authSlice';
import Toast from 'react-native-toast-message';
import {signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../../../fireBaseConfig/fireBaseConfig';

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  data: string;
  statusCode: number;
  message: string;
}

const useAdminLogin = () => {
  const dispatch = useDispatch();
  const tryLogin = async (values: ILoginRequest) => {
    try {
      const url = signInWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      const response: any = await url;
      Toast.show({
        type: 'success',
        text1: 'Login Successfully',
        visibilityTime: 2500,
      });
      dispatch(
        login({
          userInfo: response?.data,
          isLoggedIn: true,
          token: '',
        }),
      );
    } catch (err: any) {
      console.log('', err);
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        visibilityTime: 25000,
      });
    }
  };

  return {
    tryLogin,
  };
};

export {useAdminLogin};
