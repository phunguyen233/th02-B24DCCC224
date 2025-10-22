import React, { useEffect, useState } from "react";
import axios from "axios";

interface Article {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  url: string;
  published_at: string;
}

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios.get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then(res => setArticles(res.data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="news-card">
      <h2>Bài 3 - Tin tức vũ trụ</h2>
      {articles.map(a => (
        <div key={a.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <img src={a.image_url} alt={a.title} style={{ width: "100%", maxWidth: 400 }} />
          <h3>{a.title}</h3>
          <p>{a.summary}</p>
          <p><strong>Ngày đăng:</strong> {new Date(a.published_at).toLocaleDateString()}</p>
          <a href={a.url} target="_blank" rel="noreferrer">Đọc tin gốc</a>
        </div>
      ))}
    </div>
  );
};

export default NewsApp;
