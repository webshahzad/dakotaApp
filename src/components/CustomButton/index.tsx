/* eslint-disable react-hooks/rules-of-hooks */
import {Spinner} from 'native-base';
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {theme} from '../../theme';
import {Caption} from '../Typography';

interface IProps {
  onPressHandler: () => void;
  title: string;
  isDisable?: boolean;
  isLoading?: boolean;
  borderBtn?: boolean;
}

function CustomButton(props: IProps) {
  const {title, onPressHandler, isLoading, isDisable, borderBtn, ...res} =
    props;

  const buttonStyles = {
    backgroundColor: borderBtn ? 'transparent' : '#233973',
    borderColor: borderBtn ? '#233973' : '#233973',
    color: borderBtn ? '#233973' : theme.colors.appWhite[600],
  };

  return (
    <TouchableOpacity
      {...res}
      activeOpacity={0.5}
      onPress={onPressHandler}
      style={[styles.btn_wrapper, buttonStyles]}
      disabled={isDisable}>
      {isLoading ? (
        <Spinner mb={5} mt={5} />
      ) : (
        <Caption color={buttonStyles.color} style={styles.btn_title}>
          {title}
        </Caption>
      )}
    </TouchableOpacity>
  );
}

CustomButton.defaultProps = {
  isDisable: false,
  isLoading: false,
  borderBtn: false,
};

export default CustomButton;

const styles = StyleSheet.create({
  btn_wrapper: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn_title: {
    fontSize: 16,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});
