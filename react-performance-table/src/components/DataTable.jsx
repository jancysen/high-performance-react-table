import { useMemo } from "react"
import TableRow from "./TableRow"

const DataTable = ({ data }) => {
  const rows = useMemo(() => {
    return data.map(user => (
      <TableRow key={user.id} user={user} />
    ))
  }, [data])

  return (
    <table border="1" cellPadding="8" width="100%">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

export default DataTable
