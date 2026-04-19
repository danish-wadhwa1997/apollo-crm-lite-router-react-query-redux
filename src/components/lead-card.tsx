import { ILead } from "../types/leads";

interface ILeadCardProps extends ILead {
  onClick: (id: string) => void;
}

const LeadCard = ({
  id,
  name,
  notes,
  email,
  status,
  onClick,
}: ILeadCardProps) => {
  const handleCardClick = () => {
    onClick(id);
  };
  return (
    <div onClick={handleCardClick} style={{border:"1px solid black", margin:"10px", padding:"5px", flexBasis:"20%"}}>
      <p>{id}</p>
      <p>{name}</p>
      <p>{email}</p>
      <p>{status}</p>
      <p>{notes}</p>
    </div>
  );
};

export default LeadCard;
