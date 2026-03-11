import React from 'react';
import {Image, Text, View} from 'native-base';
import {TouchableOpacity} from 'react-native';
import {useAppTheme} from '../../../../theme/useTheme';
import Feather from 'react-native-vector-icons/Feather';
import { setSelectedItem } from '../../../../redux/bookDetails/bookDetailsSlice';
import { useDispatch } from 'react-redux';

interface IGridViewItemProps {
  item: any;
  navigation: any;
}

function GridViewItem(props: IGridViewItemProps) {
  const theme = useAppTheme();
  const {item, navigation} = props;
  const dispatch = useDispatch();
  const key = `item-${item.id}`;

  const handleDetails = () => {
    dispatch(setSelectedItem(item));
    navigation.navigate('BookDetails', {item});
  };

  return (
    <View key={key} px={2} width="100%">
      <TouchableOpacity activeOpacity={0.5}  onPress={handleDetails}>
        <View borderColor="gray.500" borderRadius={5} borderWidth={1} mt={2}>
          <Image
            position="relative"
            alt="img"
            height={240}
            width="100%"
            borderRadius={5}
            source={{uri: item?.imageUrl}}
          />
          <View
            top={2}
            left={2}
            position="absolute"
            bg="#fff"
            width={60}
            justifyContent="center"
            borderRadius={10}
            alignItems="center"
            flexDir="row">
            <Feather name="star" color={theme.colors.yellow[900]} />
            <Text fontWeight="bold">4.5/</Text>
            <Text color={theme.colors.gray[900]}>5</Text>
          </View>
        </View>
        <View alignSelf="center">
          <Text
            color={theme.colors.black[600]}
            fontSize={16}
            fontWeight="bold"
            mb={1}
            numberOfLines={1}>
            {item?.title}
          </Text>
          <Text numberOfLines={1} color={theme.colors.black[600]}>
            {item?.description}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default GridViewItem;
