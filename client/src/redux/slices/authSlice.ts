// src/redux/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User } from '~/types';
import api from '~/network/api'; // Adjust the import based on your project structure
import { apis } from '~/constants/apis';

interface AuthSlice {
  user: User;
  userId: string;
  loading: boolean;
  error: string | null;
}

const initialState: AuthSlice = {
  user: {},
  userId: "",
  loading: false,
  error: null,
};

// Define the async thunk
export const getUser = createAsyncThunk('auth/getUser', async (_, thunkAPI) => {
  try {
    const response = await api.get(apis.user); // Adjust the API endpoint as needed
    console.log("🚀 ~ getUser ~ response:", response.data)
    return response.data; // Assuming the response contains the user data
  } catch (error: any) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    setUserId: (state, action: PayloadAction<string>) => {
      state.userId = action.payload
    },
    storeToken: (state, action: PayloadAction<string>) => {
      localStorage.setItem('token', action.payload)
    },
    resetAuthSlice: (state) => {
      state.user = {};
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setUser, setUserId, storeToken, resetAuthSlice } = authSlice.actions;
export default authSlice.reducer;
