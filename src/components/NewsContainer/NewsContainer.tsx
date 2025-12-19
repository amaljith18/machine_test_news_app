import "./NewsContainer.scss";
import { useEffect } from "react";
import NewsCard from "../NewsCard/NewsCard";
import { useFetchNews } from "../../CustomHook/useFetchNews";

const NewsContainer = () => {
  const { news, loading, fetchNews } = useFetchNews();

  useEffect(() => {
    const handleScroll = () => {
      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200;

      if (bottomReached) {
        fetchNews();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchNews]);

  return (
    <div className="news-container">
      {news.map((item, index) => (
        <NewsCard key={index} {...item} />
      ))}

      {loading && <p>Loading more news...</p>}
    </div>
  );
};

export default NewsContainer;
