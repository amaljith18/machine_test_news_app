import "./NewsCard.scss";
import type { NewsItem } from "../../types/news";

const NewsCard = ({ title, description, image_url, link }: NewsItem) => {
  return (
    <a href={link} target="_blank" className="news-card">
      <div className="news-card__content">
        <div className="news-card__date">2024-06-07</div>
        <h3 className="news-card__title">{title}</h3>
        <p className="news-card__description">{description}</p>
      </div>

      {image_url && (
        <img
          src={image_url}
          alt={title}
          className="news-card__image"
        />
      )}
    </a>
  );
};

export default NewsCard;
