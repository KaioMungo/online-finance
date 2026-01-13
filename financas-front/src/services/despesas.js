import { api } from "./api";

export const getDespesas = () => api.get("/despesas");
export const getDespesaById = (id) => api.get(`/despesas/${id}`);
export const addDespesa = (data) => api.post("/despesas", data);
export const updateDespesa = (id, data) => api.put(`/despesas/${id}`, data);
export const deleteDespesa = (id) => api.delete(`/despesas/${id}`);
