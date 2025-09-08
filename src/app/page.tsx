"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [advocates, setAdvocates] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const limit = 5; // rows per page

  useEffect(() => {
    const fetchAdvocates = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `/api/advocates?search=${encodeURIComponent(searchTerm)}&page=${page}&limit=${limit}`
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const { data, totalPages } = await res.json();
        setAdvocates(data);
        setTotalPages(totalPages);
      } catch (e: any) {
        setError(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchAdvocates();
  }, [searchTerm, page]);

  const handleReset = () => {
    setSearchTerm("");
    setPage(1);
  };

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Solace Advocates</h1>

      {/* Search & Reset */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <label className="flex-1 flex items-center gap-2">
          <span className="font-medium text-gray-700">Search:</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Name, City, Degree, or Specialty"
            className="flex-1 border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition w-full sm:w-auto"
          />
        </label>

        {searchTerm && (
          <button
            onClick={handleReset}
            className="px-4 py-2 border border-gray-300 rounded bg-gray-100 hover:bg-gray-200 transition"
          >
            Reset
          </button>
        )}
      </div>

      {/* Loading & Error */}
      {loading && <p className="text-blue-600 font-medium mb-4">Loading advocates...</p>}
      {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

      {!loading && !error && (
        <>
          <p className="mb-2 text-gray-600">
            Showing results for:{" "}
            <span className="font-semibold">{searchTerm || "All Advocates"}</span>
          </p>

          {/* Table */}
          <div className="overflow-x-auto border rounded shadow-sm">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  {["First Name","Last Name","City","Degree","Specialties","Years","Phone"].map((h) => (
                    <th key={h} className="p-3 text-left text-gray-700 font-medium border-b">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {advocates.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-4 text-center text-gray-500">
                      No advocates found
                    </td>
                  </tr>
                ) : (
                  advocates.map((a, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50 transition">
                      <td className="p-2">{a.firstName}</td>
                      <td className="p-2">{a.lastName}</td>
                      <td className="p-2">{a.city}</td>
                      <td className="p-2">{a.degree}</td>
                      <td className="p-2 space-y-1">
                        {a.specialties.map((s: string, i: number) => (
                          <div key={i}>{s}</div>
                        ))}
                      </td>
                      <td className="p-2">{a.yearsOfExperience}</td>
                      <td className="p-2">{a.phoneNumber}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
            >
              Prev
            </button>
            <span className="px-2 py-1 text-gray-700">
              Page {page} of {totalPages}
            </span>
            <button
              className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}
