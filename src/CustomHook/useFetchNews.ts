import { useEffect, useState } from "react";
import axios from "axios";
import type { NewsItem } from "../types/news";

const API_KEY = "pub_2809cea3811c4c2fbf6fe6307e1ffa59";
const BASE_URL = "https://newsdata.io/api/1/latest";

export const useFetchNews = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await axios.get(BASE_URL, {
        params: { apikey: API_KEY },
      });
      setNews(prev => [...prev, ...response.data.results]);
    } catch (error) {
      console.error("Failed to fetch news", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchNews();
  }, []);

  return { news, loading, fetchNews }; 
};
