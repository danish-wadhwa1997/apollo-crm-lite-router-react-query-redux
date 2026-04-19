import { createSlice } from "@reduxjs/toolkit";
import { IFetchError, ILead } from "../../types/leads";

interface ILeadDetailsState {
  lead: ILead;
  leadId: string;
  loading: boolean;
  error: IFetchError;
}

const initialLeadDetailsState: ILeadDetailsState = {
  lead: {
    id: "",
    name: "",
    notes: "",
    status: "",
    createdAt: "",
    email: "",
  },
  leadId: "",
  loading: false,
  error: {
    status: false,
    errorInfo: "",
  },
};

const leadDetailSlice = createSlice({
  name: "leadDetails",
  initialState: initialLeadDetailsState,
  reducers: {
    fetchLeadDetailsRequested: (state) => {
      state.loading = true;
      state.error = initialLeadDetailsState.error;
    },
    fetchLeadDetailsSuccess: (state, action) => {
      state.lead = action.payload;
      state.loading = false;
    },
    fetchLeadDetailsFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setLeadId: (state, action) => {
      state.leadId = action.payload;
    },
  },
});

export const {
  fetchLeadDetailsFailed,
  fetchLeadDetailsRequested,
  fetchLeadDetailsSuccess,
  setLeadId,
} = leadDetailSlice.actions;
export const leadDetailsReducer = leadDetailSlice.reducer;
