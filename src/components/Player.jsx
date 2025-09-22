import { useState } from "react";

export default function Player({ initialName, symbol, isActive }) {
  const [isEditting, setIsEditting] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  function handleClick() {
    setIsEditting((isEditting) => !isEditting); // pass function to toggle latest state value
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;
  if (isEditting) {
    editablePlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={(event) => handleChange(event)}
      />
    );
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button
        onClick={() => {
          setIsEditting(!isEditting);
        }}
      >
        {isEditting ? "Save" : "Edit"}
      </button>
    </li>
  );
}
