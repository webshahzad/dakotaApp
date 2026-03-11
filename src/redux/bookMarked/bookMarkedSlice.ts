import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface BookmarkedState {
  bookmarks: any[];
}

const initialState: BookmarkedState = {
  bookmarks: [],
};

const bookmarkedSlice = createSlice({
  name: 'bookmarked',
  initialState,
  reducers: {
    addBookmark: (state, action: PayloadAction<any>) => {
      console.log('action add', action);
      state.bookmarks.push(action.payload);
    },
    removeBookmark: (state, action: PayloadAction<string>) => {
      console.log('action remove', action);

      state.bookmarks = state.bookmarks.filter(
        bookmark => bookmark.id !== action.payload,
      );
    },
  },
});

export const {addBookmark, removeBookmark} = bookmarkedSlice.actions;

export default bookmarkedSlice.reducer;
