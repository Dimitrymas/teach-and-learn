import {UserType} from "@/api";
import {IRootState} from "@/store";
import {createSlice} from '@reduxjs/toolkit';
import {getToken, saveToken} from "./authUtils.ts";

export interface IAuthState {
    isAuthenticated: boolean;
    user?: UserType;
    token?: string;
}


const initialState: IAuthState = {
    isAuthenticated: !!getToken(),
    token: getToken(),
};


export const authSlice = createSlice({
    name: 'authReducer',
    initialState,
    reducers: {
        setUser: (state, action: { payload: UserType }) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.token = undefined;
            state.user = undefined
            saveToken(undefined);
        },
        login: (state, action: { payload: string }) => {
            state.isAuthenticated = true;
            state.token = action.payload;
            saveToken(action.payload);
        }
    },
});

export const authSelectors = {
    getIsAuthenticated: (state: IRootState) => state.authReducer.isAuthenticated,
    getUser: (state: IRootState) => state.authReducer.user,
    getToken: (state: IRootState) => state.authReducer.token,
};

export const authReducer = authSlice.reducer;



