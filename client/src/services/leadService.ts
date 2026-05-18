import API from "./api";

export interface LeadData {
  name: string;
  email: string;
  status: "New" | "Contacted" | "Qualified" | "Lost";
  source: "Website" | "Instagram" | "Referral";
}

export const getLeads = (token: string, params = {}) => {
  return API.get("/leads", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params,
  });
};

export const createLead = (token: string, data: LeadData) => {
  return API.post("/leads", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const updateLead = (token: string, id: string, data: Partial<LeadData>) => {
  return API.put(`/leads/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const deleteLead = (token: string, id: string) => {
  return API.delete(`/leads/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};