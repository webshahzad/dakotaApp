/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {Text, View} from 'native-base';
import {TextField} from '../../../components/TextField';
import CustomButton from '../../../components/CustomButton';
import {sendPasswordResetEmail} from 'firebase/auth';
import {
  IForgotPassword,
  useForgotPasswordForm,
} from './hook/useForgotPasswordForm';
import Toast from 'react-native-toast-message';
import {auth} from '../../../fireBaseConfig/fireBaseConfig';

interface IProps {
  navigation: any;
}

const ForgotPassword = (props: IProps) => {
  const {navigation} = props;
  const [isLoading, setIsLoading] = useState(false);

  const initValues: IForgotPassword = {
    email: '',
  };

  const onSubmit = async (values: IForgotPassword) => {
    setIsLoading(true);

    if (values.email != null) {
      sendPasswordResetEmail(auth, values.email)
        .then(() => {
          const msg = 'Password reset email has been sent successfully';
          Toast.show({
            type: 'success',
            text1: msg,
            visibilityTime: 2500,
          });
        })
        .catch(error => {
          const errorCode = error.code;
          const errorMessage = error.message;
          Toast.show({
            type: 'error',
            text1: errorMessage,
            visibilityTime: 2500,
          });
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      const msg = 'Please enter a valid email';
      Toast.show({
        type: 'error',
        text1: msg,
        visibilityTime: 2500,
      });
      setIsLoading(false);
    }
  };

  const formik = useForgotPasswordForm(onSubmit, initValues);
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

  console.log('errors', errors);
  return (
    <View flex={1} justifyContent="center" p={5}>
      <View style={styles.shadow} borderRadius={10} p={4} bg="#f6f7f9">
        <Text textAlign="center" fontSize={18} fontWeight="bold">
          Forgot Password
        </Text>
        <View pt={3}>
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
          <View
            flexDir="row"
            justifyContent="space-between"
            pt={8}
            alignItems="center">
            <View width="45%">
              <CustomButton
                borderBtn
                title="Back"
                onPressHandler={() => {
                  navigation.goBack();
                }}
              />
            </View>
            <View width="45%">
              <CustomButton
                title="Save"
                isLoading={isLoading}
                onPressHandler={() => {
                  handleSubmit();
                }}
                isDisable={isLoading}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
export default ForgotPassword;
