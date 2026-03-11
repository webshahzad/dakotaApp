/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Text, View} from 'native-base';
import React, {useEffect} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import {TextField} from '../../../components/TextField';
import {Button} from '../../../components/PaperButton';
import {ILogin, useLoginForm} from './hook/useLoginForm';
import {useAppTheme} from '../../../theme/useTheme';
import {sendPasswordResetEmail} from 'firebase/auth';
import {auth} from '../../../fireBaseConfig/fireBaseConfig';
import {useAdminLogin} from '../query/useApiActions';
import CustomButton from '../../../components/CustomButton';

interface ILoginProps {
  navigation: any;
}

function Login(props: ILoginProps) {
  const {navigation} = props;
  const theme = useAppTheme();

  const {tryLogin} = useAdminLogin();

  const [show, setShow] = React.useState(false);
  const togglePasswordView = () => setShow(s => !s);

  const initValues: ILogin = {
    email: '',
    password: '',
  };

  const onSubmit = async (values: ILogin) => {
    try {
      isSubmitting;
      await tryLogin(values);
      !isSubmitting;
    } catch (error) {
      !isSubmitting;
    }
  };

  const onResetPassword = () => navigation.navigate('ForgotPassword');

  const formik = useLoginForm(onSubmit, initValues);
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
              Log In
            </Text>
            <Text
              fontSize={14}
              pb={10}
              textAlign="center"
              color={theme.colors.white[900]}>
              Please Log In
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
              <Text fontSize={22} textAlign="center" fontWeight="bold">
                Log In
              </Text>
            </View>
            <View>
              <View>
                <TextField
                  mt={5}
                  label="E-mail"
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
                  label="Password"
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
                <View py={6} alignItems="flex-end">
                  <TouchableOpacity onPress={onResetPassword}>
                    <Text
                      textDecorationLine="underline"
                      fontWeight="bold"
                      fontSize={16}
                      color="#3c7ef3">
                      Forgot Password
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View pt={1} alignItems="center">
                <CustomButton
                  title="Log In"
                  isLoading={isSubmitting}
                  onPressHandler={() => {
                    handleSubmit();
                  }}
                  isDisable={isSubmitting}
                />
                <Text py={2}>Or Login with</Text>
              </View>
            </View>
          </View>
          <View>
            <View flexDir="row" py={5} justifyContent="center">
              <TouchableOpacity style={styles.icons}>
                <Entypo color="#0A66C2" name="facebook-with-circle" size={30} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.insta}>
                <LinearGradient
                  style={{borderRadius: 360}}
                  colors={[
                    '#405DE6',
                    '#5851DB',
                    '#833AB4',
                    '#C13584',
                    '#E1306C',
                    '#FD1D1D',
                    '#F56040',
                    '#F77737',
                  ]}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}>
                  <Entypo name="instagram-with-circle" size={30} />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity style={{width: 30, height: 30}}>
                <Entypo color="#0A66C2" name="linkedin-with-circle" size={30} />
              </TouchableOpacity>
            </View>
            <View justifyContent="center" flexDir="row" pt={2}>
              <Text fontSize={16}>Don't have an account ? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text
                  textDecorationLine="underline"
                  fontWeight="bold"
                  fontSize={16}
                  color="#3c7ef3">
                  Create Account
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
export default Login;
