import { useMemo, useState } from "react";

const topics = ["Components", "Effects", "Context", "Reducers", "Refs"];

function UseMemo() {
  const [query, setQuery] = useState("");
  const filteredTopics = useMemo(
    () =>
      topics.filter((topic) =>
        topic.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query],
  );

  return (
    <div className="demo">
      <label className="input-label" htmlFor="memo-search">
        Filter topics
      </label>
      <input
        className="text-input"
        id="memo-search"
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try “ref”"
        type="search"
        value={query}
      />
      <p className="demo-note">
        Matching topics: <strong>{filteredTopics.length}</strong>
      </p>
      <ul className="topic-list">
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => <li key={topic}>{topic}</li>)
        ) : (
          <li>No matching topics</li>
        )}
      </ul>
    </div>
  );
}

export default UseMemo;
