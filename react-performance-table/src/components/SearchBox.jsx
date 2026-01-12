import React from "react"

const SearchBox = React.memo(({ search, onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
    />
  )
})

export default SearchBox
