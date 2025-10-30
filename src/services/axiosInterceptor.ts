import { toast } from "react-toastify";
import axios from "axios";
import { buildAuthHeader } from "@/utils/auth";

export const axiosApiInstance = axios.create();

const queryToken = import.meta.env.VITE_QUERY_TOKEN;
const authType = import.meta.env.VITE_AUTH_TYPE;

// Request interceptor
axiosApiInstance.interceptors.request.use(
  (config: any) => {
    config.headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...config.headers,
    };

    const authHeader = buildAuthHeader();
    if (authHeader) {
      config.headers.Authorization = authHeader;
    }

    if (authType === "query" && queryToken) {
      config.params = {
        ...(config.params || {}),
        token: queryToken,
      };
    }

    return config;
  },
  (error: any) => Promise.reject(error)
);

// Response interceptor
axiosApiInstance.interceptors.response.use(
  (response: any) => response,
  async (error: any) => {
    const originalRequest = error.config;

    // Network error
    if (error.response === undefined) {
      if (originalRequest._retry) {
        toast.error("Server error. Please try again later.");
        return;
      }
      originalRequest._retry = true;
      toast.warning("Network error. Retrying...");
      return axiosApiInstance(originalRequest);
    }

    const { status } = error.response;

    if (status === 401 && !originalRequest._retry) {
      toast.error("Unauthorized!");
      localStorage.clear();
      // Redirect to login route if needed
      // window.location.href = "/login";
    } else if (status === 500) {
      if (originalRequest._retry) {
        toast.error("Internal server error. Please try again later.");
      } else {
        originalRequest._retry = true;
        return axiosApiInstance(originalRequest);
      }
    } else if (status === 404) {
      toast.error("Server not found.");
    } else if (status > 500) {
      if (originalRequest._retry) {
        toast.error("Server error. Please try again later.");
      } else {
        originalRequest._retry = true;
        return axiosApiInstance(originalRequest);
      }
    } else if (status === 400) {
      toast.error("Bad request. Please try again later.");
    }

    return Promise.reject(error);
  }
);

export default axiosApiInstance;
