
import axios from "axios";

const API_URL = "http://localhost:5000/api/ai/recommend"; // backend endpoint you’ll make next

export const getAIRecommendations = async (mood) => {
  try {
    const res = await axios.post(API_URL, { mood });
    return res.data.recommendations;
  } catch (err) {
    console.error("AI API error:", err);
    return [];
  }
};
