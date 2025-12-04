import { Dialog } from "@headlessui/react";
import { LightBulbIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

function ContractReviewModal({ isOpen, onClose, data }) {
  if (!data) return null;

  // Mapeo para mostrar los valores de employment_type y termination_notice con formato amigable
  const employmentTypeMap = {
    full_time: "Full Time",
    part_time: "Part Time",
    casual: "Casual",
    contractor: "Contractor",
    not_clear: "Not Clear",
  };

  const terminationNoticeMap = {
    "1_week": "1 Week",
    "2_weeks": "2 Weeks",
    "4_weeks": "4 Weeks",
    not_clear: "Not Clear",
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto my-5">
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />

        <div className="relative bg-white text-gray-900 w-full max-w-3xl p-8 rounded-2xl shadow-xl z-50">
          <Dialog.Title className="text-3xl font-bold text-center mb-6">
            📋 Contract Analysis Summary
          </Dialog.Title>
          {/* Sección nueva: Employment Details - versión más moderna y limpia */}
          <section className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-5 border-b border-gray-300 pb-2">
              🧑‍💼 Employment Summary
            </h3>
            <div className="flex flex-wrap gap-6">
              {/* Employment Type */}
              <div className="flex items-center bg-blue-50 rounded-lg shadow-sm px-5 py-4 w-full sm:w-[48%]">
                <svg
                  className="w-6 h-6 text-blue-500 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m2 0a2 2 0 110 4H7a2 2 0 110-4h10zM7 8a4 4 0 014-4h2a4 4 0 014 4v4H7V8z" />
                </svg>
                <div>
                  <p className="text-lg font-medium text-gray-700">Employment Type</p>
                  <p className="text-md font-semibold text-blue-700 capitalize">
                    {employmentTypeMap[data.employment_type] || data.employment_type}
                  </p>
                </div>
              </div>

              {/* Termination Notice */}
              <div className="flex items-center bg-yellow-50 rounded-lg shadow-sm px-5 py-4 w-full sm:w-[48%]">
                <svg
                  className="w-6 h-6 text-yellow-500 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m4-2h1v2h-1a2 2 0 00-2 2v1h3" />
                </svg>
                <div>
                  <p className="text-lg font-medium text-gray-700">Termination Notice</p>
                  <p className="text-md font-semibold text-yellow-700 capitalize">
                    {terminationNoticeMap[data.termination_notice] || data.termination_notice}
                  </p>
                </div>
              </div>

              {/* Employee */}
              <div className="flex items-center bg-green-50 rounded-lg shadow-sm px-5 py-4 w-full">
                <svg
                  className="w-6 h-6 text-green-500 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A12 12 0 0112 15a12 12 0 016.879 2.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-lg font-medium text-gray-700">Employee</p>
                  <p className="text-md font-semibold text-green-700 truncate ">
                    {data.employee || "N/A"}
                  </p>
                </div>
              </div>

              {/* Employer */}
              <div className="flex items-center bg-purple-50 rounded-lg shadow-sm px-5 py-4 w-full">
                <svg
                  className="w-6 h-6 text-purple-500 mr-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14c-6 0-8 3-8 3v1h16v-1s-2-3-8-3z" />
                </svg>
                <div>
                  <p className="text-md font-medium text-gray-700">Employer</p>
                  <p className="text-sm font-semibold text-purple-700 truncate ">
                    {data.employer || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {data.illegal_clauses.length > 0 && (<section className="mb-6">
            <h3 className="text-sm font-bold tracking-wide text-red-600 mb-2">
              ❌ Possible Illegal Clauses Detected
            </h3>
            <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
              {data.illegal_clauses.map((item, index) => (
                <div key={index} className="border border-gray-300 p-4 rounded-lg bg-red-50">
                  <div className="flex items-center mb-1">
                    <ExclamationTriangleIcon className="h-5 w-5 text-red-600 mr-2" />
                    <span className="font-medium text-sm">{item.clause}</span>
                  </div>
                  <p className="text-sm text-gray-700">{item.reason}</p>
                </div>
              ))}
            </div>
          </section>)}
          

          <section className="mb-6">
            <h3 className="text-sm font-bold text-gray-500 tracking-wide mb-2">⚠️ Review Advice</h3>
            <div className="space-y-4 max-h-48 overflow-y-auto pr-2">
              {data.review_advice.map((item, index) => (
                <div key={index} className="border border-gray-300 p-4 rounded-lg bg-yellow-50">
                  <div className="flex items-center mb-2">
                    <LightBulbIcon className="h-5 w-5 text-yellow-600 mr-2" />
                    <span className="font-medium text-sm">
                      Risk Level: {(item.risk * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{item.advice}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-6">
            <h3 className="text-sm font-bold text-gray-500 tracking-wide mb-2">🧠 General Advice</h3>
            <p className="text-gray-700 text-sm">{data.general_advice}</p>
          </section>

          <section className="mb-6">
            <h3 className="text-sm font-bold text-gray-500 tracking-wide mb-2">
              💼 Salary Base Compared to Career
            </h3>
            <p className="capitalize text-gray-700 text-sm">{data.salary_base_career}</p>
          </section>

          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="h-12 px-6 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

export default ContractReviewModal;
