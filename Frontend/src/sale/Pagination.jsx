import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Pagination({ totalRecords, sales, setSales }) {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5); // default page size

    // Calculate total pages
    const totalPages = Math.ceil(totalRecords / pageSize);

    const handlepageSize = async (pagesize) => {
        try {
            const res = await axios.get(`https://localhost:7272/api/Sale/Page/${1}/${pagesize}`);
            //   console.log(res.data)
            setSales(res.data);
            console.log(res.data)
        } catch (err) {
            console.error("Failed to fetch sale", err);
            toast.error("Failed to fetch sale");
        }
        setPageSize(pagesize);
        setCurrentPage(1);
    }

    const handlePage = async (n) => {
        setCurrentPage(n);
        try {
            const res = await axios.get(`https://localhost:7272/api/Sale/Page/${n}/${pageSize}`);
            //   console.log(res.data)
            setSales(res.data);
        } catch (err) {
            console.error("Failed to fetch sale", err);
            toast.error("Failed to fetch sale");
        }
    }

    const handlePrev = async () => {
        try {
            const res = await axios.get(`https://localhost:7272/api/Sale/Page/${currentPage - 1}/${pageSize}`);
            setCurrentPage((prev) => prev - 1)
            //   console.log(res.data)
            setSales(res.data);
        } catch (err) {
            console.error("Failed to fetch sale", err);
            toast.error("Failed to fetch sale");
        }
    }

    const handleNext = async () => {
        try {
            const res = await axios.get(`https://localhost:7272/api/Sale/Page/${currentPage + 1}/${pageSize}`);
            setCurrentPage((prev) => prev + 1)
            //   console.log(res.data)
            setSales(res.data);
        } catch (err) {
            console.error("Failed to fetch sale", err);
            toast.error("Failed to fetch sale");
        }
    }

    useEffect(() => {
        handlePage(1);
    }, [])


    return (
        <div className="flex flex-col items-end space-y-2 mt-4">
            {/* Info Section */}
            <div className="text-sm text-gray-300">
                Showing page {currentPage} of {totalPages} | {totalRecords} records
            </div>

            {/* Page Size Selector */}
            <div className="flex items-center space-x-2">
                <label htmlFor="pageSize" className="text-sm text-gray-400">
                    Page size:
                </label>
                <select
                    id="pageSize"
                    value={pageSize}
                    onChange={(e) => {
                        // setPageSize(Number(e.target.value));
                        // setCurrentPage(1); // reset to first page when size changes
                        console.log(e.target.value)
                        handlepageSize(Number(e.target.value))
                    }}
                    className="px-2 py-1 bg-gray-800 text-white rounded-md text-sm"
                >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                </select>
            </div>

            {/* Pagination Bar */}
            <nav className="inline-flex rounded-md shadow-sm space-x-1">
                {/* Prev Button */}
                <button
                    onClick={() => handlePrev()}
                    disabled={currentPage === 1}
                    className={`px-3 py-1 rounded-l-md text-sm ${currentPage === 1
                        ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                        : "bg-gray-800 text-white hover:bg-gray-700"
                        }`}
                >
                    Prev
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => {
                    const page = i + 1;
                    return (
                        <button
                            key={page}
                            onClick={() => handlePage(page)}
                            className={`px-3 py-1 text-sm ${currentPage === page
                                ? "bg-purple-600 text-white"
                                : "bg-gray-800 text-white hover:bg-purple-600"
                                }`}
                        >
                            {page}
                        </button>
                    );
                })}

                {/* Next Button */}
                <button
                    onClick={() => handleNext()}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-1 rounded-r-md text-sm ${currentPage === totalPages
                        ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                        : "bg-gray-800 text-white hover:bg-gray-700"
                        }`}
                >
                    Next
                </button>
            </nav>
        </div>
    );
}
