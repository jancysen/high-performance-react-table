import React, { useEffect, useMemo, useState } from "react"

/* -------------------- Debounce Hook -------------------- */
function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

/* -------------------- App Component -------------------- */
const PAGE_SIZE = 10

function App() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")

  /* Generate large dataset ONCE */
  const data = useMemo(() => {
    return Array.from({ length: 1000 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      age: 20 + (i % 30),
    }))
  }, [])

  /* Debounced search value */
  const debouncedSearch = useDebounce(search)

  /* Filtered data (memoized) */
  const filteredData = useMemo(() => {
    return data.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
  }, [data, debouncedSearch])

  /* Pagination logic */
  const start = (page - 1) * PAGE_SIZE
  const paginatedData = filteredData.slice(start, start + PAGE_SIZE)

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
        background: "#1e1e1e",
        minHeight: "100vh",
      }}
    >
      <h2>High-Performance React Table</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setPage(1)
        }}
        style={{
          padding: "8px",
          marginBottom: "15px",
          width: "250px",
        }}
      />

      {/* Table */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "16px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button
          disabled={start + PAGE_SIZE >= filteredData.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
