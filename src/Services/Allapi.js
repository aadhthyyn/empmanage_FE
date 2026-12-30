import AxiosConfig from "./AxiosConfig";
import { BASE_URL } from "./BaseURL";

export const addEmployee = (data) => {
  return AxiosConfig("POST", BASE_URL + "/add", data);
};

export const getEmployees = () => {
  return AxiosConfig("GET", BASE_URL + "/all");
};

export const updateEmployee = (id, data) => {
  return AxiosConfig("PUT", BASE_URL + "/update/" + id, data);
};

export const deleteEmployee = (id) => {
  return AxiosConfig("DELETE", BASE_URL + "/delete/" + id);
};
