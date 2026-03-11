/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Text, View} from 'native-base';
import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Toast from 'react-native-toast-message';
import {createUserWithEmailAndPassword, updateProfile} from 'firebase/auth';
import {TextField} from '../../../components/TextField';
import {ISignUp, useSignUpForm} from './hook/useSignUpForm';
import {useAppTheme} from '../../../theme/useTheme';
import {auth} from '../../../fireBaseConfig/fireBaseConfig';
import CustomButton from '../../../components/CustomButton';

interface ISignUpProps {
  navigation: any;
}

function SignUp(props: ISignUpProps) {
  const {navigation} = props;
  const theme = useAppTheme();
  const [show, setShow] = React.useState(false);
  const [repeat, setRepeat] = React.useState(false);

  const togglePasswordView = () => setShow(s => !s);
  const toggleRepeatPass = () => setRepeat(s => !s);

  const initValues: ISignUp = {
    userName: '',
    email: '',
    password: '',
    repeatPassword: '',
  };

  const onSubmit = (values: ISignUp) => {
    createUserWithEmailAndPassword(auth, values.email, values.password)
      .then(async userCredential => {
        Toast.show({
          type: 'success',
          text1: 'User Created Successfully',
          visibilityTime: 25000,
        });
        const user = userCredential.user;
        await updateProfile(user, {
          displayName: values.userName,
        });
        navigation.navigate('Login');
      })
      .catch(error => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Toast.show({
          type: 'error',
          text1: errorMessage,
          visibilityTime: 25000,
        });
      });
  };

  const formik = useSignUpForm(onSubmit, initValues);
  const {
    values,
    touched,
    errors,
    resetForm,
    isSubmitting,
    handleBlur,
    handleSubmit,
    handleChange,
  } = formik;

  return (
    <SafeAreaView>
      <View position="relative" height="100%" p={2}>
        <ScrollView>
          <View
            width="100%"
            position="absolute"
            bg="#233973"
            height={250}
            borderRadius={10}
            borderBottomRadius={20}>
            <Text
              fontSize={20}
              pt={10}
              textAlign="center"
              color={theme.colors.white[900]}
              fontWeight="bold">
              Sign Up
            </Text>
            <Text
              fontSize={14}
              pb={10}
              textAlign="center"
              color={theme.colors.white[900]}>
              Please Sign Up
            </Text>
          </View>

          <View
            mt={200}
            style={styles.shadow}
            justifyContent="center"
            borderRadius={10}
            m={6}
            p={5}
            bg="#f6f7f9">
            <View>
              <View>
                <Text fontSize={22} textAlign="center" fontWeight="bold">
                  Create an Account
                </Text>
              </View>
              <View>
                <TextField
                  mt={5}
                  error={touched.userName ? errors.userName : undefined}
                  maxLength={75}
                  placeholder="User Name"
                  returnKeyType="next"
                  value={values.userName}
                  onBlur={handleBlur('userName')}
                  onChangeText={handleChange('userName')}
                />
              </View>

              <View>
                <TextField
                  mt={5}
                  placeholder="E-mail address"
                  error={touched.email ? errors.email : undefined}
                  maxLength={35}
                  value={values.email}
                  onBlur={handleBlur('email')}
                  onChangeText={handleChange('email')}
                />
              </View>
              <View>
                <TextField
                  mt={5}
                  placeholder="Password"
                  error={touched.password ? errors.password : undefined}
                  maxLength={35}
                  value={values.password}
                  onBlur={handleBlur('password')}
                  onChangeText={handleChange('password')}
                  secureTextEntry={!show}
                  InputRightElement={
                    <TouchableOpacity onPress={togglePasswordView}>
                      <View mr={2}>
                        <Feather
                          color="#000"
                          name={show ? 'eye' : 'eye-off'}
                          size={20}
                        />
                      </View>
                    </TouchableOpacity>
                  }
                />
              </View>
              <View>
                <TextField
                  mt={5}
                  placeholder="Repeat Password"
                  error={
                    touched.repeatPassword ? errors.repeatPassword : undefined
                  }
                  maxLength={35}
                  value={values.repeatPassword}
                  onBlur={handleBlur('repeatPassword')}
                  onChangeText={handleChange('repeatPassword')}
                  secureTextEntry={!repeat}
                  InputRightElement={
                    <TouchableOpacity onPress={toggleRepeatPass}>
                      <View mr={2}>
                        <Feather
                          color="#000"
                          name={repeat ? 'eye' : 'eye-off'}
                          size={20}
                        />
                      </View>
                    </TouchableOpacity>
                  }
                />
              </View>
              <View pt={10} alignItems="center">
                <CustomButton
                  title="Sign Up"
                  isLoading={isSubmitting}
                  onPressHandler={() => {
                    handleSubmit();
                  }}
                  isDisable={isSubmitting}
                />
              </View>
            </View>
          </View>
          <View>
            <View justifyContent="center" flexDir="row" py={2}>
              <Text fontSize={16}>Have an account ? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text
                  textDecorationLine="underline"
                  fontWeight="bold"
                  fontSize={16}
                  color="#3c7ef3">
                  Sign in Here
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gradient: {padding: 20, height: '100%'},
  icons: {width: 30, height: 30},
  insta: {
    width: 30,
    marginLeft: 20,
    marginRight: 20,
    height: 30,
  },
  shadow: {
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
});
export default SignUp;
