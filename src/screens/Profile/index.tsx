/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Text, View} from 'native-base';
import React, {useEffect} from 'react';
import {useAppTheme} from '../../theme/useTheme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {auth} from '../../fireBaseConfig/fireBaseConfig';
import {TextField} from '../../components/TextField';
import {Button} from '../../components/PaperButton';
import {useAuthStatus} from '../../constants/useAuthStatus';
import {IUserProfile, useUserProfileForm} from './useProfileForm';
import {UserAuth} from '../Auth/interface';
import {User, updateEmail, updateProfile} from 'firebase/auth';
import Toast from 'react-native-toast-message';

interface IProps {
  navigation: any;
}

function Profile(props: IProps) {
  const {navigation} = props;
  const theme = useAppTheme();
  const user: UserAuth = useAuthStatus();
  const initValues: IUserProfile = {
    userName: user?.displayName || '',
    email: user?.email || '',
  };

  const onSubmit = async (values: IUserProfile) => {
    const user: any = auth.currentUser;
    const updateDisplayName = updateProfile(user, {
      displayName: values.userName,
    });
    const updateEmailPromise = updateEmail(user, values.email);

    try {
      await Promise.all([updateDisplayName, updateEmailPromise]);
      const msg = 'Profile updated successfully';
      Toast.show({
        type: 'success',
        text1: msg,
        visibilityTime: 2500,
      });
    } catch (error: any) {
      console.log('Error:', error);
      Toast.show({
        type: 'error',
        text1: error.message,
        visibilityTime: 2500,
      });
    }
  };

  const formik = useUserProfileForm(onSubmit, initValues);
  const {
    values,
    touched,
    errors,
    resetForm,
    setFieldValue,
    isSubmitting,
    handleBlur,
    handleSubmit,
    handleChange,
  } = formik;

  useEffect(() => {
    setFieldValue('uid', user?.uid);
    setFieldValue('userName', user?.displayName);
    setFieldValue('email', user?.email);
  }, [user]);
  return (
    <>
      <SafeAreaView>
        <View height="100%" p={5}>
          <View style={styles.shadow} borderRadius={10} p={4} bg="#f6f7f9">
            <View alignItems="center">
              <Text fontWeight="bold" fontSize={20} py={1}>
                Profile
              </Text>
              <View
                width={100}
                height={100}
                style={styles.shadow}
                justifyContent="center"
                borderRadius={360}
                bg="#233973">
                <View alignItems="center" justifyContent="center">
                  <Ionicons name="person-sharp" color="#fff" size={40} />
                </View>
              </View>
            </View>
            <View>
              <Text fontWeight="bold" fontSize={18} pt={3}>
                Personal Information
              </Text>
              <View my={5} borderBottomColor="gray.500" borderBottomWidth={1} />
              <View>
                <TextField
                  mt={5}
                  label="User Name"
                  placeholder="User Name"
                  error={touched.userName ? errors.userName : undefined}
                  maxLength={35}
                  value={values.userName}
                  onBlur={handleBlur('userName')}
                  onChangeText={handleChange('userName')}
                />
              </View>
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
              <View pt={2} alignItems="flex-end">
                <TouchableOpacity
                  onPress={() => navigation.navigate('ForgotPassword')}>
                  <Text
                    textDecorationLine="underline"
                    fontWeight="bold"
                    fontSize={16}
                    color="#3c7ef3">
                    Forgot Password
                  </Text>
                </TouchableOpacity>
              </View>
              <View pt={1} alignItems="center">
                <Button title="Save" onPress={() => handleSubmit()} />
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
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
export default Profile;
