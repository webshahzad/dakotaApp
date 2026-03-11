/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Text, View, Image} from 'native-base';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {textEllipsis} from '../../../../utils';

interface IProps {
  item: any;
  navigation: any;
}

const ChapterListItem = (props: IProps) => {
  const {item, navigation} = props;
  const handleDetails = () => {
    // navigation.navigate('BookDetails');
    alert('in working');
  };
  return (
    <View
      mt={4}
      style={styles.shadow}
      justifyContent="center"
      borderRadius={10}
      p={4}
      bg="#f6f7f9">
      <TouchableOpacity activeOpacity={0.5} onPress={handleDetails}>
        <View flexDir="row" justifyContent="space-between">
          <View flexDir="row">
            <Image
              alt="img"
              borderRadius={5}
              source={{uri: item?.imageUrl}}
              width={50}
              height={50}
            />
            <View pl={2}>
              <Text fontWeight="bold" fontSize={16}>
                {textEllipsis(item?.title, 25)}
              </Text>
              <Text fontSize={14}>{textEllipsis(item?.description, 25)}</Text>
            </View>
          </View>

          <View
            justifyContent="center"
            borderRadius={10}
            alignItems="center"
            px={3}
            flexDir="row">
            <AntDesign name="rightcircle" size={20} color="#000" />
          </View>
        </View>
      </TouchableOpacity>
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
export default ChapterListItem;
