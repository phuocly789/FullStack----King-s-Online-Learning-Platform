import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@rtk-query/codegen-openapi';
import authReducer from './slices/authSlice';
import courseReducer from './slices/courseSlice';
import userReducer from './slices/userSlice';
import { courseApi } from './api/courseApi';
import { userApi } from './api/userApi';
import { analyticsApi } from './api/analyticsApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    course: courseReducer,
    user: userReducer,
    [courseApi.reducerPath]: courseApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      courseApi.middleware,
      userApi.middleware,
      analyticsApi.middleware,
    ]),
});

setupListeners(store.dispatch);