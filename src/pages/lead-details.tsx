import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useParams } from "react-router";
import AxiosInstance from "../axios/axios-instance";
import { AppDispatch, RootState } from "../store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchLeadDetailsFailed,
  fetchLeadDetailsRequested,
  fetchLeadDetailsSuccess,
} from "../features/lead-details/lead-details";

const LeadDetails = () => {
  const { id } = useParams();
  const dispatch: AppDispatch = useDispatch();

  const {loading, error, lead}=useSelector((state:RootState)=>state.leadDetails)
  const { isPending, error:apiError, data } = useQuery({
    queryKey: ["leadDetails"],
    queryFn: async () => await AxiosInstance.get("/leads/" + id),
  });

  useEffect(() => {
    if (isPending) {
      dispatch(fetchLeadDetailsRequested());
    } else if (apiError?.message) {
      dispatch(
        fetchLeadDetailsFailed({ status: true, errorInfo: apiError.message })
      );
    } else {
      dispatch(fetchLeadDetailsSuccess(data?.data));
    }
  }, [isPending, apiError?.message, data?.data?.length]);

  if(loading)
  {
    return <div>Loading...</div>
  }
  
  if(error.status)
  {
    return <div>{error.errorInfo}</div>
  }

  return <div>
    <button>Edit</button>
    <div>
      <p>{lead.id}</p>
      <p>{lead.name}</p>
      <p>{lead.status}</p>
      <p>{lead.email}</p>
      <p>{lead.notes}</p>
    </div>
  </div>;
};

export default LeadDetails;
