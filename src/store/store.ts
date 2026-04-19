import { configureStore } from "@reduxjs/toolkit";
import { leadsReducer } from "../features/leads/leads-slice";
import { leadDetailsReducer } from "../features/lead-details/lead-details";
import { filterLeadsReducer } from "../features/filter-leads/filter-leads";

export const store = configureStore({
  reducer: {
    leads: leadsReducer,
    leadDetails: leadDetailsReducer,
    filteredLeads:filterLeadsReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
