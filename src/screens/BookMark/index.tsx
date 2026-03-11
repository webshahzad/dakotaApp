/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useEffect} from 'react';
import {View, Text} from 'native-base';
import {
  useFetchAllBook,
  useFetchAllBookMarks,
} from '../../screens/Home/query/useFetchBooks';
import {useAuthStatus} from '../../constants/useAuthStatus';
import {FlatList, ListRenderItem, SafeAreaView, StyleSheet} from 'react-native';
import BookMarkListItem from './BookMarkListItem';

interface IBookMark{
  navigation:any
}

function BookMark(props:IBookMark) {
  const { navigation} = props;
  const user = useAuthStatus();
  const {data: getAllBookMarks, refetch: refetchBooksMark} =
    useFetchAllBookMarks();
  const {
    data: getAllBook,
    isLoading,
    refetch: refetchAllBooks,
  } = useFetchAllBook();

  const bookData = getAllBook?.docs?.map((item: any) => ({
    ...item.data(),
    id: item.id,
  }));

  const bookMarkData = getAllBookMarks?.docs?.map((markItem: any) => ({
    ...markItem.data(),
  }));

  const filteredBookData = bookData?.filter((book: any) => {
    return bookMarkData?.some((bookmark: any) => {
      return bookmark?.bookId === book?.id && bookmark?.userId === user?.uid;
    });
  });

  const renderItem: ListRenderItem<any> = ({item}) => {
    return <BookMarkListItem item={item} navigation={navigation}/>;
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
          data={filteredBookData}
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

export default BookMark;
