// AxiosData.js
import { useEffect, useState } from 'react';
import axios from 'axios';

function AxiosData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState(null);

  const chargerUtilisateurs = async () => {
    try {
      setLoading(true);
      setErreur(null);

      const response = await axios.get(
        'https://jsonplaceholder.typicode.com/users'
      );
      setUsers(response.data);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerUtilisateurs();
  }, []);

  return (
    <div>
      <h2>Utilisateurs chargés avec axios</h2>

      <button onClick={chargerUtilisateurs}>Recharger les données</button>

      {loading && <p>Chargement...</p>}
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {/* 🆕 ajout de la ville */}
            {user.name} – {user.email} – {user.address?.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AxiosData;
