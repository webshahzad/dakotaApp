import React from 'react';
import {Text, View, Modal} from 'native-base';
import {StyleSheet, TouchableOpacity} from 'react-native';

type IProps = {
  open: boolean;
  message: string;
  title: string;
  handleConfirm: () => void;
  handleClose: () => void;
};

function ConfirmationModel(props: IProps) {
  const {open, message, title, handleClose, handleConfirm} = props;

  return (
    <View flex={1} marginTop={0}>
      <Modal isOpen={open} onClose={handleClose}>
        <View flex={1} justifyContent="center" alignItems="center">
          <View style={styles.modalView}>
            <Text fontWeight="bold" fontSize={22}>
              {title}
            </Text>
            <Text fontSize={18} mt={3} mb={4}>
              {message}
            </Text>

            <View flexDir="row">
              <View mr={5}>
                <TouchableOpacity style={styles.button} onPress={handleClose}>
                  <Text style={styles.buttonText}>No</Text>
                </TouchableOpacity>
              </View>
              <View>
                <TouchableOpacity
                  style={[styles.button, {backgroundColor: '#2196f3'}]}
                  onPress={handleConfirm}>
                  <Text style={styles.buttonText}>Yes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalView: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    backgroundColor: 'red',
    padding: 5,
    width: 80,
    borderRadius: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default ConfirmationModel;
