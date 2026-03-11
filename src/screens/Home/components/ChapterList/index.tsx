/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ListRenderItem,
} from 'react-native';
import {Text, View, Image, Spinner} from 'native-base';
import React from 'react';
import ChapterListItem from './ChapterListItem';
import {
  useFetchAllBook,
  useFetchAllChapters,
} from '../../../../screens/Home/query/useFetchBooks';
interface IChapterList {
  navigation: any;
  route: any;
}

function ChapterList(props: IChapterList) {
  const {route, navigation} = props;
  const {item} = route.params;
  const bookId = item?.id;
  const {data: getAllChapters, isLoading} = useFetchAllChapters();

  const chapterList = getAllChapters?.docs?.map((item: any) => ({
    ...item.data(),
    id: item.id,
  }));

  const filteredBook = chapterList?.filter(
    (chapter: any) => chapter?.bookId === bookId,
  );

  const renderItem: ListRenderItem<any> = ({item}) => {
    return <ChapterListItem item={item} navigation={navigation} />;
  };
  const keyExtractor = React.useCallback(
    (item: any, index: number) => `key-${index}-${item.id}`,
    [],
  );

  return (
    <SafeAreaView>
      <View height="100%" p={5}>
        {isLoading ? (
          <View>
            <Spinner />
          </View>
        ) : (
          <FlatList
            nestedScrollEnabled
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            data={filteredBook}
            keyExtractor={keyExtractor}
            ListEmptyComponent={
              <>
                <View p={5} alignItems="center">
                  <Text>No Chapters Found</Text>
                </View>
              </>
            }
            // ListFooterComponent={
            //   isFetchingNextPage ? <Spinner mb={20} mt={20} /> : null
            // }
            // refreshControl={
            //   <RefreshControl refreshing={isLoading} onRefresh={refetch} />
            // }
            refreshing={isLoading}
            renderItem={renderItem}
            // onEndReached={onEndReached}
            onEndReachedThreshold={0.8}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
  },
  icons: {width: 30, height: 30},
});
export default ChapterList;
