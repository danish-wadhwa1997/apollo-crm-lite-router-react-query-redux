import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ILead } from "../../types/leads";
import { fetchLeadsSuccess } from "../leads/leads-slice";

interface IFilterLeadsState {
  filter: string;
  searchValue: string;
  filteredLeads: ILead[];
}

const initialFilterLeads: IFilterLeadsState = {
  filter: "",
  searchValue: "",
  filteredLeads: [],
};

const filterLeadSlice = createSlice({
  name: "filterLeads",
  initialState: initialFilterLeads,
  reducers: {
    setFilter:(state, action:PayloadAction<string>)=>{
        state.filter=action.payload;
    },
    setSearch:(state, action:PayloadAction<string>)=>{
        state.searchValue=action.payload;
    },
    setFilteredLeads:(state, action:PayloadAction<ILead[]>)=>{
        state.filteredLeads=action.payload;
    }
  },
  extraReducers:(builder)=>{
    builder.addCase(fetchLeadsSuccess,(state, action)=>{
        state.filteredLeads=action.payload;
    })
  }
});


export const {setFilter, setSearch, setFilteredLeads}= filterLeadSlice.actions;
export const filterLeadsReducer=filterLeadSlice.reducer;