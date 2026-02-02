import { configureStore } from "@reduxjs/toolkit"; //create store\
import countReducer from "./counter/counterSlice"; //reducer for counter state
 
export const store = configureStore({
  reducer: { counter: countReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
