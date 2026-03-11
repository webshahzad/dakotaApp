/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import {StyleSheet, TouchableOpacity, Image} from 'react-native';
import {Text, View} from 'native-base';
import Feather from 'react-native-vector-icons/Feather';
import {useAppTheme} from '../../../../theme/useTheme';
import {setSelectedItem} from '../../../../redux/bookDetails/bookDetailsSlice';
import {useDispatch} from 'react-redux';

interface IListViewItem {
  item: any;
  navigation: any;
}

function ListViewItem(props: IListViewItem) {
  const {item, navigation} = props;
  const dispatch = useDispatch();
  const theme = useAppTheme();

  // const handleDetails = () => {
  //   dispatch(setSelectedItem(item));
  //   navigation.navigate('BookDetails', {item});
  // };

  const handleChapters = () => {
    navigation.navigate('ChapterList',{item});
  };
  return (
    <View
      style={styles.shadow}
      justifyContent="center"
      borderRadius={10}
      m={6}
      bg="#fff">
      <View p={4}>
        <View style={styles.shadow} borderRadius={5} bg="#f7f9fd">
          <Image
            alt="img"
            borderRadius={5}
            source={{uri: item?.imageUrl}}
            style={styles.bookImage}
          />
        </View>
        <View pt={4}>
          <View width="100%" flex={1}>
            <View flexDirection="row">
              <View justifyContent="center" px={2}>
                <Text fontWeight="bold" fontSize={16}>
                  {item?.title}
                </Text>
                <View
                  style={styles.shadow}
                  bg="#fff"
                  mt={2}
                  width={60}
                  justifyContent="center"
                  borderRadius={10}
                  alignItems="center"
                  flexDir="row">
                  <Feather name="star" color={theme.colors.yellow[900]} />
                  <Text fontWeight="bold">4.5/</Text>
                  <Text color={theme.colors.gray[900]}>5</Text>
                </View>
                <Text numberOfLines={3} pt={2} color={theme.colors.gray[900]}>
                  {item?.description}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
      <View>
        <TouchableOpacity activeOpacity={0.5} onPress={handleChapters} style={styles.btn}>
          <Text textAlign="center" p={5} color="#fff">
            Read Full Story Now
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
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
  },
  bookImage: {width: '100%', height: 155},
});

export default ListViewItem;
