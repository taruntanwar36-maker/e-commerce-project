import {createSlice} from '@reduxjs/toolkit';
import { items } from '../data/items';



const itemsSlice = createSlice({
            name:'items',
            initialState:items,
            reducers:{
                addIntialItems: (store,action) => {
                    return store;
                },
            }
});

export const itemsAction = itemsSlice.actions;

export default itemsSlice;
