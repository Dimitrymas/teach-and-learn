import {combineReducers, configureStore} from "@reduxjs/toolkit";
import {authReducer, IAuthState} from "@/features/auth/authSlice.ts";

export interface IRootState {
    authReducer: IAuthState;
}

const rootReducer = combineReducers({
    authReducer,
})

export const store = configureStore({
    devTools: import.meta.env.MODE !== 'production',
    reducer: rootReducer,
});


export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
