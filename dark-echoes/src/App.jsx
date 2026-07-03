// App.jsx
import { useState } from "react";
import { episodeList } from "./data";
import "./App.css";

function EpisodeList({ episodes, onSelect }) {
  return (
    <ul>
      {episodes.map((episode) => (
        <li key={episode.id} onClick={() => onSelect(episode)}>
          {episode.title}
        </li>
      ))}
    </ul>
  );
}

function EpisodeDetails({ episode }) {
  if (!episode) {
    return <p>Please select an episode to see more details.</p>;
  }

  return (
    <div>
      <h2>
        Episode {episode.id}: {episode.title}
      </h2>
      <p>{episode.description}</p>
    </div>
  );
}

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <div className="App">
      <h1>Episode List</h1>
      <EpisodeList episodes={episodes} onSelect={setSelectedEpisode} />
      <EpisodeDetails episode={selectedEpisode} />
    </div>
  );
}

