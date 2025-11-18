// FetchData.js
import { useEffect, useState } from 'react';

function FetchData() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState(null);

  const chargerArticles = async () => {
    try {
      setLoading(true);
      setErreur(null);

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      );
      if (!response.ok) {
        throw new Error('Erreur réseau');
      }

      const data = await response.json();
      // 🆕 on ne garde que les 10 premiers
      setArticles(data.slice(0, 10));
    } catch (err) {
      setErreur(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Chargement initial
  useEffect(() => {
    chargerArticles();
  }, []);

  return (
    <div>
      <h2>Articles chargés avec fetch()</h2>

      <button onClick={chargerArticles}>Recharger les données</button>

      {loading && <p>Chargement...</p>}
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <ul>
        {articles.map((article) => (
          <li key={article.id}>{article.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;
