import { useEffect, useState } from 'react';
import API from '../services/api';

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await API.get('/user/stores');
      setStores(res.data);

      // initialize user ratings
      const initialRatings = {};
      res.data.forEach((store) => {
        initialRatings[store.id] = store.Ratings[0]?.rating || 0;
      });
      setRatings(initialRatings);
    } catch (err) {
      console.error(err);
    }
  };

  const submitRating = async (storeId) => {
    try {
      await API.post('/user/rate-store', {
        storeId,
        rating: ratings[storeId],
      });
      alert('Rating submitted ✅');
    } catch (err) {
      console.error(err);
      alert('Failed to submit rating');
    }
  };

  return (
    <div>
      <h1>Stores</h1>
      {stores.map((store) => (
        <div
          key={store.id}
          style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}
        >
          <h3>{store.name}</h3>
          <p>{store.address}</p>
          <input
            type="number"
            min={1}
            max={5}
            value={ratings[store.id] || 0}
            onChange={(e) =>
              setRatings({ ...ratings, [store.id]: e.target.value })
            }
          />
          <button onClick={() => submitRating(store.id)}>Submit Rating</button>
        </div>
      ))}
    </div>
  );
}
