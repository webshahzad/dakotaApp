/* eslint-disable react-native/no-inline-styles */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, {useEffect, useState} from 'react';
import {View, Text, Spinner} from 'native-base';
import {TouchableOpacity, Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import {
  ImageBackground,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import {useAppTheme} from '../../../../theme';
import LinearGradient from 'react-native-linear-gradient';
import {Button} from '../../../../components/PaperButton';
import BioCharacters from '../../../BioCharacters';
import {auth, db} from '../../../../fireBaseConfig/fireBaseConfig';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import {useFetchAllBookMarks} from '../../../../screens/Home/query/useFetchBooks';
import {useQueryClient} from 'react-query';
import {QueryKeys} from '../../../../utils/QueryKeys';

interface IBookDetails {
  navigation: any;
  route: any;
}

function BookDetails(props: IBookDetails) {
  const {navigation, route} = props;

  const {data: getAllBookMarks} = useFetchAllBookMarks();
  const theme = useAppTheme();
  const {item} = route.params;
  const user: any = auth.currentUser;
  const queryClient = useQueryClient();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showFullText, setShowFullText] = useState(false);
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => setOpen(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const toggleShowMore = () => {
    setShowFullText(!showFullText);
  };

  const bookMarkData = getAllBookMarks?.docs?.map((markItem: any) => ({
    ...markItem.data(),
  }));

  useEffect(() => {
    bookMarkData?.map((x: any) => {
      if (x.bookId === item.id && x.userId === user?.uid) {
        setIsBookmarked(true);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addBookmark = async (bookId: any) => {
    setIsLoading(true);
    const bookmarksCollection = collection(db, 'bookmarks');
    const newBookmark = {
      userId: user?.uid,
      bookId: bookId,
    };

    try {
      await addDoc(bookmarksCollection, newBookmark);
      setIsBookmarked(true);
      queryClient.invalidateQueries([QueryKeys.getAllBookMarks]);
      queryClient.invalidateQueries([QueryKeys.getAllBook]);
      Toast.show({
        type: 'success',
        text1: 'Bookmark added successfully',
        visibilityTime: 2000,
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error adding bookmark',
        visibilityTime: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const removeBookmark = async (bookId: any) => {
    setIsLoading(true);
    const q = query(
      collection(db, 'bookmarks'),
      where('userId', '==', user?.uid),
      where('bookId', '==', bookId),
    );
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      const bookmarkDoc = querySnapshot.docs[0];
      try {
        await deleteDoc(doc(db, 'bookmarks', bookmarkDoc.id));
        setIsBookmarked(false);
        queryClient.invalidateQueries([QueryKeys.getAllBookMarks]);
        queryClient.invalidateQueries([QueryKeys.getAllBook]);
        Toast.show({
          type: 'success',
          text1: 'Bookmark removed successfully',
          visibilityTime: 2000,
        });
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Error removing bookmark',
          visibilityTime: 2000,
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleBookmarkClick = () => {
    if (isBookmarked) {
      removeBookmark(item?.id);
    } else {
      addBookmark(item?.id);
    }
  };

  return (
    <SafeAreaView style={{flex: 1}}>
      <View flex={1}>
        <LinearGradient
          style={{borderRadius: 5, height: '100%'}}
          colors={['#f7f9fd', '#f7f9fd', '#e4e6eb']}
          start={{x: 1, y: 0}}
          end={{x: 0, y: 1}}>
          <ScrollView>
            <View>
              <ImageBackground
                style={styles.bgImage}
                source={{uri: item?.imageUrl}}>
                <View alignItems="center">
                  <Image
                    style={styles.image}
                    alt="img"
                    height={200}
                    width={140}
                    borderRadius={5}
                    source={{uri: item?.imageUrl}}
                  />
                  <View alignItems="center">
                    <Text fontWeight="bold" fontSize={17} color="#fff">
                      {item?.title}
                    </Text>
                    <Text color="#fff">{item?.title}</Text>
                  </View>
                </View>
              </ImageBackground>
              <View px={5} justifyContent="center" py={3} style={styles.image}>
                <LinearGradient
                  style={[styles.image, {borderRadius: 5}]}
                  colors={['#f7f9fd', '#f7f9fd', '#e4e6eb']}
                  start={{x: 1, y: 0}}
                  end={{x: 0, y: 1}}>
                  <View flexDir="row" p={5} justifyContent="space-between">
                    <View
                      pr={5}
                      justifyContent="center"
                      alignItems="center"
                      flexDir="row">
                      <Feather name="star" color={theme.colors.yellow[900]} />
                      <Text px={1} fontWeight="bold">
                        4.5/
                      </Text>
                      <Text fontSize={10} color={theme.colors.gray[900]}>
                        5
                      </Text>
                    </View>
                    <View
                      px={5}
                      borderRightWidth={1}
                      borderRightColor="red.900"
                      borderLeftWidth={1}
                      borderLeftColor="red.900"
                      justifyContent="center"
                      alignItems="center"
                      flexDir="row">
                      <Feather name="star" color={theme.colors.yellow[900]} />
                      <Text px={1} fontWeight="bold">
                        4.2k
                      </Text>
                      <Text fontSize={10} color={theme.colors.gray[900]}>
                        Read
                      </Text>
                    </View>
                    <View
                      pl={5}
                      justifyContent="center"
                      alignItems="center"
                      flexDir="row">
                      <Feather name="star" color={theme.colors.yellow[900]} />
                      <Text fontWeight="bold" px={1}>
                        340
                      </Text>
                      <Text fontSize={10} color={theme.colors.gray[900]}>
                        Pages
                      </Text>
                    </View>
                  </View>
                </LinearGradient>
              </View>
              <View px={5}>
                <TouchableOpacity
                  onPress={() => handleOpen()}
                  style={styles.listing}>
                  <Text
                    fontWeight="600"
                    fontSize={16}
                    p={1.5}
                    color={theme.colors.white[900]}>
                    Bio characters
                  </Text>
                </TouchableOpacity>
                <BioCharacters open={open} handleClose={handleClose} />
                <Text fontSize={18} fontWeight="bold">
                  Synopsis
                </Text>
                <Text
                  numberOfLines={showFullText ? undefined : 12}
                  textAlign="justify">
                  {item?.description}
                </Text>
              </View>
              {!showFullText && (
                <View justifyContent="center" alignItems="center">
                  <TouchableOpacity onPress={toggleShowMore}>
                    <Text
                      alignItems="center"
                      fontSize={16}
                      color="#233973"
                      fontWeight="bold">
                      Show More
                    </Text>
                    <MaterialCommunityIcons
                      style={{textAlign: 'center'}}
                      name="chevron-down"
                      size={30}
                      color="#233973"
                    />
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {item && (
              <>
                <View
                  px={5}
                  justifyContent="space-between"
                  alignItems="center"
                  flexDir="row">
                  <TouchableOpacity
                    disabled={isLoading}
                    activeOpacity={0.5}
                    style={[
                      styles.image,
                      {
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: 55,
                        height: 55,
                        borderRadius: 5,
                        backgroundColor: '#f4ecec',
                      },
                    ]}
                    onPress={handleBookmarkClick}>
                    {isLoading ? (
                      <Spinner size="small" color="#000" />
                    ) : isBookmarked ? (
                      <FontAwesome name="bookmark" size={30} color="#000" />
                    ) : (
                      <Feather name="bookmark" size={30} color="#000" />
                    )}
                  </TouchableOpacity>
                  <View>
                    <Button
                      title="Continue Reading"
                      onPress={() => navigation.navigate('Payment')}
                    />
                  </View>
                </View>
              </>
            )}
          </ScrollView>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    paddingVertical: 20,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  listing: {
    width: 150,
    justifyContent: 'center',
    backgroundColor: '#233973',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default BookDetails;
