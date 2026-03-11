/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * @format
 */
import * as Yup from 'yup';
import {FormikHelpers, useFormik} from 'formik';

export interface IUserProfile {
  userName: string;
  email: string;
}

const defaultValues: IUserProfile = {
  userName: '',
  email: '',
};

const schema = Yup.object().shape({
  email: Yup.string()
    .required('Please enter email address')
    .email('Please enter email address.'),
});

export const useUserProfileForm = (
  onSubmit: (
    values: IUserProfile,
    formikHelpers: FormikHelpers<IUserProfile>,
  ) => void | Promise<unknown>,
  initialValues: IUserProfile = defaultValues,
) => {
  return useFormik<IUserProfile>({
    initialValues,
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    validateOnMount: true,
    onSubmit,
  });
};
