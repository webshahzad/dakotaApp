import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import {db} from '../fireBaseConfig/fireBaseConfig';

function BookDataService() {
  const bookCollectionRef = collection(db, 'books');
  const bookMarksCollectionRef = collection(db, 'bookmarks');
  const chaptersCollectionRef = collection(db, 'chapters');

  const addBooks = (newBook: any) => {
    return addDoc(bookCollectionRef, newBook);
  };

  const updateBook = (id: any, updatedBook: any) => {
    const bookDoc = doc(db, 'books', id);
    return updateDoc(bookDoc, updatedBook);
  };

  const deleteBook = (id: any) => {
    const bookDoc = doc(db, 'books', id);
    return deleteDoc(bookDoc);
  };

  const getAllBooks = () => {
    return getDocs(bookCollectionRef);
  };

  const getAllBooksMarks = () => {
    return getDocs(bookMarksCollectionRef);
  };

  const getBook = (id: any) => {
    const bookDoc = doc(db, 'books', id);
    return getDoc(bookDoc);
  };


  const getAllChapters = () => {
    return getDocs(chaptersCollectionRef);
  };

  return {
    addBooks,
    updateBook,
    deleteBook,
    getAllBooks,
    getBook,
    getAllBooksMarks,
    getAllChapters,
  };
}

export default BookDataService;
