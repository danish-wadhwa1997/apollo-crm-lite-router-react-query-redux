import ReactDOM from "react-dom";
import { useLocation } from "react-router";
import AddEditForm from "../components/add-edit-form";

const AddEditLead = () => {
  const { pathname } = useLocation();
  const isEdit = pathname.includes("edit");

  const modalRoot = document.getElementById("modal-root");
  if (!modalRoot) return null;

  return ReactDOM.createPortal(<AddEditForm isEdit={isEdit} />, modalRoot);
};

export default AddEditLead;
