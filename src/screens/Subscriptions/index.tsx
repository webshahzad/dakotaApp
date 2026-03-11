/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
} from 'react-native';
import {Text, View, Image} from 'native-base';
import React from 'react';
import {useAppTheme} from '../../theme/useTheme';
import imageLaunch from '../../assets/splashScreen/new_book_launcher.jpg';
import SubscriptionListItem from './SubscriptionListItem';

function Subscriptions() {
  const theme = useAppTheme();

  const data = [
    {
      id: 1,
      image: imageLaunch,
      title: 'Ther Melian: Discord',
      price: '$370',
    },
    {
      id: 2,
      image: imageLaunch,
      title: 'Ther Melian: Discord',
      price: '$370',
    },
    {
      id: 3,
      image: imageLaunch,
      title: 'Ther Melian: Discord',
      price: '$370',
    },
    {
      id: 4,
      image: imageLaunch,
      title: 'Ther Melian: Discord',
      price: '$370',
    },
  ];
  const renderItem: ListRenderItem<any> = ({item}) => {
    return <SubscriptionListItem item={item} />;
  };
  const keyExtractor = React.useCallback(
    (item: any, index: number) => `key-${index}-${item.id}`,
    [],
  );
  return (
    <SafeAreaView>
      <View height="100%" p={5}>
        <FlatList
          nestedScrollEnabled
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          data={data}
          keyExtractor={keyExtractor}
          ListEmptyComponent={
            <>
              <View p={5} alignItems="center">
                <Text>No Data Found</Text>
              </View>
            </>
          }
          // ListFooterComponent={
          //   isFetchingNextPage ? <Spinner mb={20} mt={20} /> : null
          // }
          // refreshControl={
          //   <RefreshControl refreshing={isLoading} onRefresh={refetch} />
          // }
          // refreshing={isLoading}
          renderItem={renderItem}
          // onEndReached={onEndReached}
          onEndReachedThreshold={0.8}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
  },
  icons: {width: 30, height: 30},
  insta: {
    width: 30,
    marginLeft: 20,
    marginRight: 20,
    height: 30,
  },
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
export default Subscriptions;
