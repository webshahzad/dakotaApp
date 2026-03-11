/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * @format
 */
import {useQuery} from 'react-query';
import BookDataService from '../../../services/book.services';
import {QueryKeys} from '../../../utils/QueryKeys';

async function fetchAllBook(): Promise<any | undefined> {
  const bookService = BookDataService();

  try {
    const url: any = bookService.getAllBooks();
    const response: any = await url;
    return response;
  } catch (error: any) {
    return undefined;
  }
}

const useFetchAllBook = () => {
  const cacheKey = [QueryKeys.getAllBook];
  return useQuery(cacheKey, () => fetchAllBook());
};

async function fetchAllBookMarks(): Promise<any | undefined> {
  const bookService = BookDataService();

  try {
    const url: any = bookService.getAllBooksMarks();
    const response: any = await url;
    return response;
  } catch (error: any) {
    return undefined;
  }
}

const useFetchAllBookMarks = () => {
  const cacheKey = [QueryKeys.getAllBookMarks];

  return useQuery(cacheKey, () => fetchAllBookMarks());
};

async function fetchAllChapters(): Promise<any | undefined> {
  const bookService = BookDataService();

  try {
    const url: any = bookService.getAllChapters();
    const response: any = await url;
    return response;
  } catch (error: any) {
    return undefined;
  }
}

const useFetchAllChapters = () => {
  const cacheKey = [QueryKeys.getAllChapters];

  return useQuery(cacheKey, () => fetchAllChapters());
};

export {useFetchAllBook, useFetchAllBookMarks, useFetchAllChapters};
