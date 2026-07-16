import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

const userDataPersistConfig = {
    key: 'user',
    storage: storage
}

export const store = configureStore({
    reducer: {
        user: persistReducer(userDataPersistConfig, userReducer),
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
})