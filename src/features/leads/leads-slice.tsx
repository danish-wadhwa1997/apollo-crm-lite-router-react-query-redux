import { createSlice } from "@reduxjs/toolkit";
import { IFetchError, ILead } from "../../types/leads";

interface ILeadSliceState {
  leads: ILead[];
  loading: boolean;
  error: IFetchError;
}

const leadInitialState: ILeadSliceState = {
  leads: [],
  loading: false,
  error: {
    status: false,
    errorInfo: "",
  },
};

const leadSlice = createSlice({
  name: "leads",
  initialState: leadInitialState,
  reducers: {
    fetchLeadsSuccess: (state, action) => {
      state.loading = false;
      state.leads = action.payload;
    },
    fetchLeadRequested: (state) => {
      state.loading = true;
      state.error = leadInitialState.error;
    },
    fetchLeadsFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchLeadRequested, fetchLeadsFailed, fetchLeadsSuccess } =
  leadSlice.actions;
export const leadsReducer = leadSlice.reducer;
