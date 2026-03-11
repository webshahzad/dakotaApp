/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useState} from 'react';
import {StyleSheet, FlatList, ListRenderItem} from 'react-native';
import {Text, View} from 'native-base';
import {useAppTheme} from '../../../../theme/useTheme';
import GridViewItem from './GridViewItem';

interface ISignUpProps {
  navigation: any;
  data: any;
}
function SignUp(props: ISignUpProps) {
  const {navigation, data} = props;
  const theme = useAppTheme();

  const renderItem: ListRenderItem<any> = ({item}) => {
    return <GridViewItem item={item} navigation={navigation} />;
  };
  const keyExtractor = React.useCallback(
    (item: any, index: number) => `key-${index}-${item.id}`,
    [],
  );

  return (
    <View>
      <FlatList
        nestedScrollEnabled
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={keyExtractor}
        numColumns={2}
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
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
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
  listing: {backgroundColor: '#233973', borderRadius: 10},
  column: {width: '50%', marginVertical: 5},
});
export default SignUp;
