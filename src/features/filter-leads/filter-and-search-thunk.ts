import { AppDispatch, RootState } from "../../store/store";
import { ILead } from "../../types/leads";
import {
  filterBySearch,
  filterByStatus,
} from "../../utilities/filter-and-search";
import { setFilter, setFilteredLeads, setSearch } from "./filter-leads";

export const filterAndSearch = (filter: string, search: string) => {
  return (dispatch: AppDispatch, getState: () => RootState) => {
    const {
      leads: { leads },
    }: RootState = getState();
    let filteredList: ILead[];
    if (filter && !search) {
      dispatch(setFilter(filter));
      dispatch(setSearch(""));
      filteredList = filterByStatus(leads, filter, "status");
    } else if (search && !filter) {
      dispatch(setSearch(search));
      dispatch(setFilter(""));
      filteredList = filterBySearch(leads, search, ["name", "notes"]);
    } else if (search && filter) {
      dispatch(setFilter(filter));
      dispatch(setSearch(search));
      filteredList = filterBySearch(leads, search, ["name", "notes"]);
      filteredList = filterByStatus(filteredList, filter, "status");
    } else {
      dispatch(setFilter(""));
      dispatch(setSearch(""));
      filteredList = leads;
    }
    dispatch(setFilteredLeads(filteredList));
  };
};
