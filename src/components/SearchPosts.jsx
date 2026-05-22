import React, { useState } from 'react';

export const SearchPosts = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const search = async () => {
    const response = await fetch(`http://localhost:4000/api/search?query=${query}`);
    const data = await response.json();
    setResults(data);
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search posts"
      />{"  "}
      <button onClick={search}>Search</button>

      <ul>
        {results.map((post) => (
          <li key={post._id}>
            <p><strong>Title:</strong> {post._source.title}</p>
            <p><strong>Body:</strong> {post._source.body}</p>
            <p><strong>Tags:</strong> {post._source.tags?.join(', ')}</p>
            <p><strong>Published:</strong> {post._source.published === true ? 'True' : 'False'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

 