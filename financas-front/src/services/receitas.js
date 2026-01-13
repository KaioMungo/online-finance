import { api } from "./api";

export const getReceitas = () => api.get("/receitas");
export const getReceitaById = (id) => api.get(`/receitas/${id}`);
export const addReceita = (data) => api.post("/receitas", data);
export const updateReceita = (id, data) => api.put(`/receitas/${id}`, data);
export const deleteReceita = (id) => api.delete(`/receitas/${id}`);
