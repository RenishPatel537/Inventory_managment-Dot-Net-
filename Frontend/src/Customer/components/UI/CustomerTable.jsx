export default function CustomerTable({ columns, data }) {
    console.log(Object.values(data))
    return (
        <div className="overflow-x-auto bg-purple-950 bg-opacity-80 rounded-xl shadow-lg">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-purple-800 text-white">
                        {columns.map((col, i) => (
                            <th key={i} className="px-4 py-3 text-sm font-semibold border-b border-purple-700">
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, i) => (
                        <tr
                            key={i}
                            className="hover:bg-purple-900 transition-colors border-b border-purple-800"
                        >
                            {Object.values(row).map((val, j) => (
                                <td key={j} className="px-4 py-3 text-sm">
                                    {val}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
