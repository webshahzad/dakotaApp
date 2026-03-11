import {createSlice} from '@reduxjs/toolkit';

export interface bookDetailsState {
  selectedItem: any;
}

const initialState: bookDetailsState = {
  selectedItem: null,
};

export const bookDetailsSlice = createSlice({
  name: 'bookDetails',
  initialState,
  reducers: {
    setSelectedItem: (state, action) => {
      state.selectedItem = action.payload;
    },
  },
});

export const {setSelectedItem} = bookDetailsSlice.actions;

export default bookDetailsSlice.reducer;
