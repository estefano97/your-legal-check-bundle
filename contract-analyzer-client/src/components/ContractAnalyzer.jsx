import MainInformation from "./MainInformation";
import UploadForm from "./UploadForm";

function ContractAnalyzer() {
   return (
  <>
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-start justify-center">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8">
        {/* Información del contrato */}
        <MainInformation />

        {/* Formulario de subida */}
        <UploadForm />
      </div>
    </div>
  </>
);

}

export default ContractAnalyzer;