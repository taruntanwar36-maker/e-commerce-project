import {createSlice} from '@reduxjs/toolkit';
import { items } from '../data/items';



const fetchStatusSlice = createSlice({
            name:'fetchStatus',
            initialState:{
                fetchDone:false,
                currentlyFetching:false,
            },
            reducers:{
                markFetchDone: (state) => {
                    return state.fetchDone = true;
                },
                 markFetchingStarted: (state) => {
                    return state.fetchDone = true;
                },
                markFetchingFinished: (state) => {
                    return state.fetchDone = false;
                },
            }
});

export const fetchStatusSliceAction = fetchStatusSlice.actions;

export default fetchStatusSlice;
