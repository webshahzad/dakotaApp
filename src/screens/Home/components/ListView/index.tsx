/* eslint-disable @typescript-eslint/no-unused-vars */
import {View, Avatar, Text, Spinner, FlatList} from 'native-base';
import {
  ListRenderItem,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import ListViewItem from './ListViewItem';

interface IListView {
  navigation: any;
  data: any;
}

function ListView(props: IListView) {
  const {navigation, data} = props;

  const renderItem: ListRenderItem<any> = ({item}) => {
    return <ListViewItem item={item} navigation={navigation} />;
  };

  const keyExtractor = React.useCallback(
    (item: any, index: number) => `key-${index}-${item.id}`,
    [],
  );

  return (
    <>
      <FlatList
        nestedScrollEnabled
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={keyExtractor}
        ListEmptyComponent={
          <>
            <View p={5} alignItems="center">
              <Text>No Books Found</Text>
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
    </>
  );
}
const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
  },
});

export default ListView;
