/*import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name:'feed',
    initialState:null,
    reducers:{
        addFeed: (state,action) => action.payload,
        removeFeed: (state,action) => null
    }
})

export const {addFeed} = feedSlice.actions;
export default feedSlice.reducer*/


import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: null,

  reducers: {
    addFeed: (state, action) => {
      return action.payload;
    },

    removeUserFromFeed: (state, action) => {
      return state.filter(
        (user) => user._id !== action.payload
      );
    },

    clearFeed: () => null,
  },
});

export const {
  addFeed,
  removeUserFromFeed,
  clearFeed,
} = feedSlice.actions;

export default feedSlice.reducer;
