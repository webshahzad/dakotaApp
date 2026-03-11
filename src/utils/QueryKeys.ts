/**
 * @format
 */
const QueryKeys = {
  getAllBook: 'getAllBook',
  getAllBookMarks: 'getAllBookMarks',
  getAllChapters: 'getAllChapters',
};

export type QueryKeysType = keyof typeof QueryKeys;

export {QueryKeys};
