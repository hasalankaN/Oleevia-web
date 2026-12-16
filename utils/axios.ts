import type { AxiosError } from "axios";
import axios from "axios";

const axiosService = () => {
  const defaultOptions = {
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.BASE_URL,
  };

  const instance = axios.create(defaultOptions);

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      return Promise.reject(error.response?.data ?? error.message);
    }
  );

  return instance;
};

export default axiosService();
