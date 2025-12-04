import axios from "axios";
import { useState } from "react";
import ContractReviewModal from "./ContractReviewModal";

function UploadForm() {
    const [IsSendingFile, setIsSendingFile] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [result, setResult] = useState(null);
    const [email, setEmail] = useState("");
    const [file, setFile] = useState(null);
    const [IsSendingRequest, setIsSendingRequest] = useState(false)

    const [uploadProgress, setUploadProgress] = useState(0);
    const [fileReady, setFileReady] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setFileReady(false);
            simulateUpload();
        }
    };

    const simulateUpload = () => {
        setUploadProgress(0);
        setIsSendingFile(true);
        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsSendingFile(false);
                    setFileReady(true);
                    return 100;
                }
                return prev + 10;
            });
        }, 150);
    };

    const handleSubmit = async (e) => {
        setIsSendingRequest(true);
        console.log(file);
        e.preventDefault();
        const formData = new FormData();
        formData.append("file", file); // asegúrate que `file` sea un objeto tipo File

        try {
            const req = await axios.post(`${import.meta.env.VITE_API_URL}/analyze`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            console.log(req.data);
            setResult(req.data);
            setIsModalOpen(true);

            setEmail("");
            setFile(null);
            setUploadProgress(0);
            setFileReady(false);
        } catch (error) {
            console.error("Error al enviar archivo:", error);
        }
        setIsSendingRequest(false);
    };

    const isFormValid = email && file && fileReady;

    return (
        <>
        {IsSendingRequest && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
            {/* Modal */}
            <ContractReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={result} />

            <section className="w-full lg:w-1/2 bg-white rounded-2xl p-8 flex flex-col items-center">
                <div className="text-center w-full">
                    <h2 className="text-3xl font-bold text-gray-900">Upload your employment contract</h2>
                    <p className="mt-2 text-sm text-gray-400">upload document less than 50MB in PDF</p>
                </div>

                <form className="mt-8 w-full space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500 tracking-wide">Your email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full text-base p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
                            placeholder="mail@gmail.com"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-500 tracking-wide">Attach Document</label>
                        <label className="flex flex-col items-center justify-center w-full h-60 border-4 border-dashed border-gray-400 rounded-lg p-6 group text-center cursor-pointer">
                            <div className="flex flex-col items-center justify-center h-full">
                                <div className="flex max-h-48 w-2/5 mx-auto -mt-4">
                                    <img
                                        className="h-36 object-center"
                                        src="https://img.freepik.com/free-vector/image-upload-concept-landing-page_52683-27130.jpg?size=338&ext=jpg"
                                        alt="Upload Illustration"
                                    />
                                </div>
                                <p className="text-gray-500 mt-4 text-sm">
                                    {file ? (
                                        <span className="font-semibold text-blue-600">{file.name}</span>
                                    ) : (
                                        <>Drag and drop files here or <span className="underline text-blue-600">select a file</span></>
                                    )}
                                </p>
                                {IsSendingFile && (
                                    <div className="w-full mt-4">
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-500 h-2 rounded-full transition-all duration-200"
                                                style={{ width: `${uploadProgress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1 text-center">{uploadProgress}%</p>
                                    </div>
                                )}
                                {fileReady && !IsSendingFile && (
                                    <p className="text-xs text-green-600 mt-2">✅ File is ready!</p>
                                )}
                            </div>
                            <input
                                type="file"
                                className="hidden"
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                required
                            />
                        </label>
                    </div>

                    <p className="text-sm text-gray-400">File type: doc, pdf, images</p>

                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className={`h-14 w-full flex justify-center text-white p-4 rounded-full font-semibold transition duration-300 ${isFormValid ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-400 cursor-not-allowed"
                            }`}
                    >
                        {IsSendingFile ? "Uploading..." : "Upload"}
                    </button>
                </form>
            </section>
        </>
    );
}

export default UploadForm;
