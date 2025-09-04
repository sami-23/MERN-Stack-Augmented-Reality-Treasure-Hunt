import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const response = await axios.get('/api/players');
      setPlayers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>MERN Stack AR Treasure Hunt</h1>
      <PlayerList players={players} />
    </div>
  );
}

const PlayerList = ({ players }) => {
  return (
    <ul>
      {players.map(player => (
        <li key={player._id}>
          {player.name} - Score: {player.score}
        </li>
      ))}
    </ul>
  );
};

export default App;