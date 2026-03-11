import {StyleSheet, TouchableOpacity} from 'react-native';
import {Text, View, Image} from 'native-base';
import {useAppTheme} from '../../theme/useTheme';
import React from 'react';
import imageLaunch from '../../assets/splashScreen/new_book_launcher.jpg';


interface IProps {
    item: any;
  }

function BioCharacterItem(props:IProps) {
    const {item} = props;

  const theme = useAppTheme();

  return (
    <View>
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
                {item?.name}
              </Text>

              <Text pt={2} color={theme.colors.gray[900]}>
                {item?.description}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <View pt={3}>
        <TouchableOpacity
          // onPress={handleClose}
          style={styles.btn}>
          <Text textAlign="center" p={5} color="#fff">
            Close
          </Text>
        </TouchableOpacity>
      </View>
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
export default BioCharacterItem;
