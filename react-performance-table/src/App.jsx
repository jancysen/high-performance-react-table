import { useCallback, useMemo, useState } from "react"
import { generateData } from "./utils/generateData"
import { useDebounce } from "./hooks/useDebounce"
import DataTable from "./components/DataTable"
import SearchBox from "./components/SearchBox"
import Pagination from "./components/Pagination"

const DATA = generateData(10000)
const PAGE_SIZE = 50

function App() {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(search)

  const filteredData = useMemo(() => {
    return DATA.filter(user =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
  }, [debouncedSearch])

  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE)

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return filteredData.slice(start, start + PAGE_SIZE)
  }, [filteredData, page])

  const handleSearch = useCallback((value) => {
    setSearch(value)
    setPage(1)
  }, [])

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage)
  }, [])

  return (
  <div style={{ padding: "20px" }}>
    <h1 style={{ color: "red" }}>APP IS RENDERING</h1>

    <h2>High-Performance React Table</h2>

    <SearchBox search={search} onSearch={handleSearch} />

    <DataTable data={paginatedData} />

    <Pagination
      currentPage={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    />
  </div>
)

}

export default App
