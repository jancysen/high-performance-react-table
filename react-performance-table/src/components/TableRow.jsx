import React from "react"

const TableRow = React.memo(({ user }) => {
  return (
    <tr>
      <td>{user.id}</td>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.age}</td>
    </tr>
  )
})

export default TableRow
