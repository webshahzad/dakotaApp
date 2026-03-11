/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Text, View, Image, Spinner} from 'native-base';
import React, {useState} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import {useAppTheme} from '../../theme/useTheme';
import GridView from './components/GridView';
import ListView from './components/ListView';
import {useFetchAllBook} from './query/useFetchBooks';
import {useAuthStatus} from '../../constants/useAuthStatus';
import {useSelector} from 'react-redux';
import {RootState} from 'redux/store';

interface ISignUpProps {
  navigation: any;
}

function Home(props: ISignUpProps) {
  const {navigation} = props;
  const theme = useAppTheme();
  const user = useAuthStatus();
  const [view, setView] = useState(false);
  const bookDetails = useSelector((state: RootState) => state.bookDetails);
  const item = bookDetails?.selectedItem;

  const {
    data: getAllBook,
    isLoading,
    refetch: refetchAllBooks,
  } = useFetchAllBook();

  const bookData = getAllBook?.docs?.map((item: any) => ({
    ...item.data(),
    id: item.id,
  }));

  const handleDetails = () => {
    navigation.navigate('BookDetails', {item});
  };


  return (
    <SafeAreaView>
      <View position="relative" height="100%" p={2}>
        <ScrollView>
          <View
            width="100%"
            position={bookDetails?.selectedItem ? 'absolute' : null}
            bg="#233973"
            height={250}
            alignItems="center"
            borderRadius={10}
            borderBottomRadius={20}>
            <Text
              fontSize={20}
              pt={10}
              textAlign="center"
              color={theme.colors.white[900]}
              fontWeight="bold">
              Hello {user?.displayName}
            </Text>
            <Text
              width="40%"
              fontSize={14}
              pb={10}
              textAlign="center"
              color={theme.colors.white[900]}>
              Which book suits your current mood ?
            </Text>
          </View>
          {bookDetails?.selectedItem && (
            <>
              <View mt={150}>
                <View
                  style={styles.shadow}
                  justifyContent="center"
                  borderRadius={10}
                  mt={6}
                  mr={6}
                  ml={6}
                  p={5}
                  bg={theme.colors.white[900]}>
                  <Text color="#233973" fontWeight="bold" pb={2}>
                    Recent Viewed
                  </Text>
                  <View
                    style={styles.shadow}
                    borderRadius={5}
                    p={5}
                    bg="#f7f9fd">
                    <Text
                      color={theme.colors.gray[900]}
                      fontSize={14}
                      fontWeight="bold">
                      Remember ,{user?.displayName} you have an unfinished book
                      {/* since july 30,2023 */}
                    </Text>
                    <TouchableOpacity onPress={handleDetails}>
                      <Text
                        color={theme.colors.red[400]}
                        fontWeight="bold"
                        textDecorationLine="underline">
                        Continue reading
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View pt={4}>
                    <View width="100%" flex={1}>
                      <View>
                        <View flexDirection="row">
                          <View width="30%">
                            <Image
                              alt="img"
                              borderRadius={5}
                              mr={2}
                              source={{
                                uri: bookDetails?.selectedItem?.imageUrl,
                              }}
                              width={69}
                              height={69}
                            />
                          </View>
                          <View justifyContent="center" width="70%" px={2}>
                            <Text fontWeight="bold" fontSize={16}>
                              {bookDetails?.selectedItem?.title}
                            </Text>
                            {/* <Text
                          numberOfLines={3}
                          pt={2}
                          color={theme.colors.gray[900]}>
                          Book
                          <Text fontWeight="bold" color="#000">
                            3
                          </Text>
                          of 4
                        </Text> */}
                          </View>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </>
          )}

          <View>
            <View mx={6}>
              <View my={4} flexDir="row">
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => setView(!view)}
                  style={styles.listing}>
                  {/* <Text
                    pr={2}
                    fontWeight="600"
                    fontSize={16}
                    py={1.5}
                    color={theme.colors.white[900]}>
                    {view ? 'Grid View' : ' List View'}
                  </Text> */}
                  <Feather
                    name={view ? 'grid' : 'list'}
                    size={20}
                    color={theme.colors.white[900]}
                  />
                </TouchableOpacity>
              </View>
            </View>
            <View>
              {isLoading ? (
                <View p={5}>
                  <Spinner />
                </View>
              ) : (
                <View>
                  {view ? (
                    <GridView data={bookData} navigation={navigation} />
                  ) : (
                    <ListView data={bookData} navigation={navigation} />
                  )}
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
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
  listing: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#233973',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {width: '50%', marginVertical: 5},
});
export default Home;
