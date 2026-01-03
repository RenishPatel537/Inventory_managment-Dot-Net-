import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from 'react-hot-toast';

export default function InvoicePage() {
    const [saleIds, setSaleIds] = useState([]);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    // fetch sale IDs
    useEffect(() => {
        axios
            .get("https://localhost:7272/api/Sale/GetSaleId")
            .then((res) => setSaleIds(res.data))
            .catch(() => toast.error("Failed to fetch Sale IDs"));
    }, []);

    // open invoice
    const showInvoice = async (id) => {
        try {
            const url = `https://localhost:7272/api/Invoice/download/Invoice_${id}.pdf`;
            const res = await axios.get(url, { responseType: "blob" });

            if (res.status === 200) {
                const blobUrl = URL.createObjectURL(res.data);
                setSelectedInvoice(blobUrl);
            } else {
                toast.error("Invoice not found");
            }
        } catch {
            toast.error("Invoice not found");
        }
    };

    // close invoice modal
    const closeInvoice = () => {
        setSelectedInvoice(null);
    };

    return (
        <div className="p-6">
            <Toaster toastOptions={{ duration: 2000, }} />
            <h2 className="text-xl font-bold mb-4">Sale Invoices</h2>
            <ul className="space-y-2">
                {saleIds.map((id) => (
                    <li key={id} className="flex items-center justify-between">
                        <span className="font-medium">Sale ID: {id}</span>
                        <button
                            onClick={() => showInvoice(id)}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md"
                        >
                            Show Invoice
                        </button>
                    </li>
                ))}
            </ul>

            {/* 🔹 Popup modal for invoice */}
            {selectedInvoice && (
                <div className="fixed inset-0 bg-black/50 bg-opacity-60 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-3/4 lg:w-2/3 h-[80%] relative">
                        {/* Close button */}
                        <button
                            onClick={closeInvoice}
                            className="absolute top-3 right-3 text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-md"
                        >
                            Close
                        </button>

                        {/* Invoice iframe */}
                        <iframe
                            src={selectedInvoice}
                            width="100%"
                            height="100%"
                            title="Invoice PDF"
                            className="rounded-b-lg"
                        ></iframe>
                    </div>
                </div>
            )}
        </div>
    );
}
