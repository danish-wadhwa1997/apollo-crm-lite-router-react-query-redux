export enum ELeadStatus {
  CONVERTED = "converted",
  LOST = "lost",
  NEW = "new",
  CONTACTED = "contacted",
}

export interface ILead {
  createdAt: string;
  name: string;
  email: string;
  notes: string;
  status: ELeadStatus|"";
  id: string;
}

export interface IFetchError {
  status: boolean;
  errorInfo: string;
}
