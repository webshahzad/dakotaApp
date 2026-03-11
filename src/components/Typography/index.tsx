/**
 * @format
 */

import * as React from 'react';
import {IInputProps, Text} from 'native-base';

function Caption(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text color="#818488" fontSize="sm" {...rest}>
      {children}
    </Text>
  );
}

function Title(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text color="black.700" fontSize="sm" fontWeight="bold" {...rest}>
      {children}
    </Text>
  );
}

function SubTitle(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text color="black.700" fontSize="sm" {...rest}>
      {children}
    </Text>
  );
}

export {Caption, Title, SubTitle};
