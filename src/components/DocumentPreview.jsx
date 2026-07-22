import { useState } from "react";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import DocumentTemplate from "../templates/DocumentTemplate";
import LetterTemplate from "../templates/LetterTemplate";
import style from "./DocumentPreview.module.css";
import { BatchDownloader } from "../utils/batchDownloader";
import InformationAboutChzp from "../templates/InformationAboutChzp";

const DocumentPreview = ({ data }) => {
  const [showPreview, setShowPreview] = useState(true);
  const [activeTemplate, setActiveTemplate] = useState("health");

  if (!data) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No data available for preview</p>
      </div>
    );
  }

  return (
    <div className={style.documentPreview}>
      <div className={style.buttonContainer}>
        {/* downlaod all */}
        <button
          className={style.buttonTwo}
          onClick={() => BatchDownloader(data)}
        >
          Download all files
        </button>
        {/* Preview Toggle */}
        <button
          onClick={() => setShowPreview(!showPreview)}
          className={style.button}
        >
          {showPreview ? "Hide Preview" : "Show PDF Preview"}
        </button>

        {/* Download Buttons */}
        {/* <PDFDownloadLink
          document={<DocumentTemplate data={data} />}
          fileName={`health-report-${data.invoiceNumber || "draft"}.pdf`}
          className={`${style.link} bg-blue-600`}
        >
          {({ loading }) =>
            loading ? "Generating Health Report..." : "📋 Download  Report"
          }
        </PDFDownloadLink>

        <PDFDownloadLink
          document={<LetterTemplate data={data} />}
          fileName={`letter-${data.invoiceNumber || "draft"}.pdf`}
          className={`${style.link} bg-green-600`}
        >
          {({ loading }) =>
            loading ? "Generating Letter..." : "📄 Download Letter"
          }
        </PDFDownloadLink> */}
      </div>

      {/* PDF Preview */}
      {showPreview && (
        <div className={style.pdfDocumentModal}>
          {/* Template Toggle Buttons */}
          <div
            style={{
              marginBottom: "10px",
              textAlign: "center",
              display: "flex",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <button
              onClick={() => setActiveTemplate("health")}
              className={style.buttonDocument}
            >
              📋 Health Report Preview
            </button>
            <button
              onClick={() => setActiveTemplate("letter")}
              className={style.buttonDocument}
            >
              📄 Letter Preview
            </button>
            <button
              onClick={() => setActiveTemplate("Information")}
              className={style.buttonDocument}
            >
              📄 Information Preview
            </button>
          </div>

          {/* PDF Viewer */}
          <div className={style.pdfContent} style={{ height: "1024px" }}>
            {/* To force a re-render, add a key prop to the PDFViewer that changes when activeTemplate changes.*/}
            <PDFViewer key={activeTemplate} width="100%" height="100%">
              {activeTemplate === "health" && <DocumentTemplate data={data} />}
              {activeTemplate === "letter" && <LetterTemplate data={data} />}
              {activeTemplate === "Information" && (
                <InformationAboutChzp data={data} />
              )}
            </PDFViewer>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentPreview;
