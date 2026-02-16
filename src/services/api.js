// Axios API service
import axios from "axios";

// Backend base URL
const API = axios.create({
  baseURL: "https://ai-product-api.onrender.com",
  timeout: 60000, // 60 sec for Render cold start
  headers: {
    "Content-Type": "application/json",
  },
});

// Retry helper (important for Render sleep issue)
const retryRequest = async (fn, retries = 2) => {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0 && error.code === "ECONNABORTED") {
      console.warn("Retrying request due to timeout...");
      return retryRequest(fn, retries - 1);
    }
    throw error;
  }
};

// Search API function
export const searchProducts = async (query) => {
  try {
    const response = await retryRequest(() =>
      API.post("/search", { query })
    );
    return response.data;
  } catch (error) {
    console.error("API error:", error.message);
    throw new Error("Server is waking up. Please try again in a moment.");
  }
};
