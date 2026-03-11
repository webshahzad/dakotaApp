/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * @format
 */
import * as Yup from 'yup';
import {FormikHelpers, useFormik} from 'formik';
import {PASS_REGEX, USERNAME_REGEX} from '../../../../constants/common';

export interface ISignUp {
  userName: string;
  email: string;
  password: string;
  repeatPassword: string;
}

const defaultValues: ISignUp = {
  userName: '',
  email: '',
  password: '',
  repeatPassword: '',
};

const schema = Yup.object().shape({
  userName: Yup.string()
    .required('please enter user name')
    .min(
      4,
      'Username must be between 4-75 characters, contain 1 letter, and may contain no special characters except hyphen.',
    )
    .matches(
      USERNAME_REGEX,
      'Username must be between 4-75 characters, contain 1 letter, and may contain no special characters except hyphen.',
    ),
  email: Yup.string()
    .required('Please enter email address')
    .email('Please enter a valid email address.'),

  password: Yup.string()
    .required('Please enter password')
    .matches(
      PASS_REGEX,
      'Password must be between 8-128 characters, it must contain 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character.',
    ),
  repeatPassword: Yup.string()
    .required('Password must match.')
    .oneOf([Yup.ref('password'), null], 'Password must match.'),
});

export const useSignUpForm = (
  onSubmit: (
    values: ISignUp,
    formikHelpers: FormikHelpers<ISignUp>,
  ) => void | Promise<unknown>,
  initialValues: ISignUp = defaultValues,
) => {
  return useFormik<ISignUp>({
    initialValues,
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    validateOnMount: true,
    onSubmit,
  });
};
