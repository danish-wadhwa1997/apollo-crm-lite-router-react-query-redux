import { useEffect } from "react";
import { useParams } from "react-router";

interface IAddEditFormProps {
  isEdit: boolean;
}

const AddEditForm = ({ isEdit }:IAddEditFormProps) => {
    const {id}=useParams();
    useEffect(()=>{
        
    },[isEdit,id])

  return <div>AddEditForm</div>;
};

export default AddEditForm;
