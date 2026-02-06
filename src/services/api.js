// Axios API service
import axios from "axios";

// Backend base URL (production safe)
const API = axios.create({
  baseURL: "https://ai-product-api.onrender.com",
  timeout: 15000, // prevent infinite loading
  headers: {
    "Content-Type": "application/json",
  },
});

// Search API function
export const searchProducts = async (query) => {
  try {
    const response = await API.post("/search", { query });
    return response.data;
  } catch (error) {
    console.error("API error:", error);
    throw error;
  }
};
