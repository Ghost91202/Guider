import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const fetchSavedCandidates = createAsyncThunk(
  'candidates/fetchSavedCandidates',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API}/api/search/saved-candidates`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return res.data.candidates || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const saveCandidateToggle = createAsyncThunk(
  'candidates/saveCandidateToggle',
  async (candidateId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API}/api/search/candidate/${candidateId}/save`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return { candidateId, saved: res.data.saved };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const initialState = {
  saved: [],
  loading: false,
  error: null
};

const candidateSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSavedCandidates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSavedCandidates.fulfilled, (state, action) => {
        state.loading = false;
        state.saved = action.payload;
      })
      .addCase(fetchSavedCandidates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(saveCandidateToggle.fulfilled, (state, action) => {
        // Update saved list based on response
        const { candidateId, saved } = action.payload;
        if (saved) {
          if (!state.saved.find(c => c._id === candidateId)) {
            state.saved.push({ _id: candidateId });
          }
        } else {
          state.saved = state.saved.filter(c => c._id !== candidateId);
        }
      });
  }
});

export const { clearError } = candidateSlice.actions;
export default candidateSlice.reducer;
