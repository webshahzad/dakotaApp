/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Text, View, Image, Modal} from 'native-base';
import {useAppTheme} from '../../theme/useTheme';
import imageLaunch from '../../assets/splashScreen/new_book_launcher.jpg';

interface BioCharacters {
  navigation?: any;
  open: boolean;
  handleClose: () => void;
}

function BioCharacters(props: BioCharacters) {
  const {navigation, open, handleClose} = props;
  const theme = useAppTheme();

  return (
    <View flex={1}>
      <Modal isOpen={open} onClose={handleClose}>
        <View>
          <View
            style={styles.shadow}
            justifyContent="center"
            borderRadius={10}
            m={5}
            bg="#fff">
            <View p={4}>
              <View style={styles.shadow} borderRadius={5} bg="#f7f9fd">
                <Image
                  alt="img"
                  borderRadius={5}
                  source={imageLaunch}
                  width="100%"
                  height={250}
                />
              </View>
              <View pt={4}>
                <View width="100%">
                  <View flexDirection="row">
                    <View justifyContent="center" px={2}>
                      <Text textAlign="center" fontWeight="bold" fontSize={16}>
                        BIO Character image
                      </Text>

                      <Text pt={2} color={theme.colors.gray[900]}>
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry. Lorem Ipsum has been the
                        industry's standard dummy text ever since the 1500s,
                        when an unknown printer took a galley of type and
                        scrambled it to make a type specimen book. It has
                        survived not only five centuries,
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View pt={3}>
                <TouchableOpacity onPress={handleClose} style={styles.btn}>
                  <Text textAlign="center" p={5} color="#fff">
                    Close
                  </Text>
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
  btn: {
    backgroundColor: '#233973',
    borderRadius: 10,
  },
});

export default BioCharacters;
