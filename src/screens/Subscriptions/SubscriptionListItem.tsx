import React from 'react';
import {StyleSheet} from 'react-native';
import {Text, View, Image} from 'native-base';
import Feather from 'react-native-vector-icons/Feather';
import {useAppTheme} from '../../theme';

interface IProps {
  item: any;
}

const SubscriptionListItem = (props: IProps) => {
  const {item} = props;
  const theme = useAppTheme();

  return (
    <View
      mt={4}
      style={styles.shadow}
      justifyContent="center"
      borderRadius={10}
      p={4}
      bg="#f6f7f9">
      <View flexDir="row">
        <View>
          <Image
            alt="img"
            borderRadius={5}
            source={item?.image}
            width={100}
            height={100}
          />
        </View>
        <View pl={2}>
          <Text fontSize={17}>{item?.title}</Text>
          <Text pb={1} fontSize={15} fontWeight="bold">
            $360
          </Text>
          <Text
            textAlign="center"
            borderRadius={4}
            width={73}
            bg="green.200"
            color="gray.900"
            fontSize={13}
            fontWeight="bold">
            Purchased
          </Text>
          <View
            mt={1.5}
            style={styles.shadow}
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
      </View>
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
export default SubscriptionListItem;
