import { useQuery } from "@tanstack/react-query";
import AxiosInstance from "../axios/axios-instance";
import { ChangeEvent, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store";
import {
  fetchLeadRequested,
  fetchLeadsFailed,
  fetchLeadsSuccess,
} from "../features/leads/leads-slice";
import LeadCard from "../components/lead-card";
import { setLeadId } from "../features/lead-details/lead-details";
import { useNavigate } from "react-router";
import { filterAndSearch } from "../features/filter-leads/filter-and-search-thunk";
import { ELeadStatus } from "../types/leads";

const LeadsList = () => {
  const {
    isPending,
    error: apiError,
    data,
  } = useQuery({
    queryKey: ["leads"],
    queryFn: async () => await AxiosInstance.get("/leads"),
  });

  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();
  const {
    leads: { loading, error },
    filteredLeads: { searchValue, filter, filteredLeads },
  } = useSelector((state: RootState) => state);

  useEffect(() => {
    if (isPending) {
      dispatch(fetchLeadRequested());
    } else if (apiError?.message) {
      dispatch(fetchLeadsFailed({ status: true, errorInfo: apiError.message }));
    } else {
      if (data && data?.data?.length > 0) {
        dispatch(fetchLeadsSuccess(data.data));
      }
    }
  }, [data?.data?.length, isPending, apiError?.message]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error.status) {
    return <div>{error.errorInfo}</div>;
  }
  const handleCardClick = (id: string) => {
    dispatch(setLeadId(id));
    navigate("/leads/" + id);
  };

  const handleFilterChange = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch(filterAndSearch(e.target.value, searchValue));
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(filterAndSearch(filter, e.target.value));
  };

  return (
    <div>
      <div>
        <input value={searchValue} onChange={handleSearchChange} />
        <select value={filter} onChange={handleFilterChange}>
          <option value={""}>All</option>
          {Object.values(ELeadStatus).map((status) => (
            <option key={status} value={status}>
              {status.toUpperCase()}
            </option>
          ))}
        </select>
        <p>Count: {filteredLeads.length}</p>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-evenly",
          alignItems: "center",
        }}
      >
        {filteredLeads.length > 0 &&
          filteredLeads.map((lead) => (
            <LeadCard
              {...lead}
              key={lead.createdAt + lead.email}
              onClick={handleCardClick}
            />
          ))}
      </div>
    </div>
  );
};

export default LeadsList;
