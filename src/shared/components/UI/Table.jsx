const Table = ({ headers, data, renderRow }) => {
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b">
          {headers.map((header, idx) => (
            <th
              key={idx}
              className={`py-2 text-gray-600 ${
                header.align === 'right' ? 'text-right' : 'text-left'
              }`}
            >
              {header.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, idx) => (
          <tr key={idx} className="border-b last:border-0">
            {renderRow(item, idx)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Table
