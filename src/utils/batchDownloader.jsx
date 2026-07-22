import { pdf } from "@react-pdf/renderer";
import DocumentTemplate from "../templates/DocumentTemplate";
import LetterTemplate from "../templates/LetterTemplate";
import InformationAboutChzp from "../templates/InformationAboutChzp";

export async function BatchDownloader(data) {
  try {
    const reportBlob = await pdf(<DocumentTemplate data={data} />).toBlob();
    const letterBlob = await pdf(<LetterTemplate data={data} />).toBlob();
    const informationBlob = await pdf(
      <InformationAboutChzp data={data} />,
    ).toBlob();

    const reportUrl = URL.createObjectURL(reportBlob);
    const letterUrl = URL.createObjectURL(letterBlob);
    const informationUrl = URL.createObjectURL(informationBlob);

    const reportLink = document.createElement("a");
    reportLink.href = reportUrl;
    reportLink.download = `health-report-${data.invoiceNumber || "draft"}.pdf`;
    reportLink.click();

    setTimeout(() => {
      // Download letter
      const letterLink = document.createElement("a");
      letterLink.href = letterUrl;
      letterLink.download = `letter-${data.invoiceNumber || "draft"}.pdf`;
      letterLink.click();

      // Cleanup
      URL.revokeObjectURL(reportUrl);
      URL.revokeObjectURL(letterUrl);
    }, 100);
    setTimeout(() => {
      const infomrationLink = document.createElement("a");
      infomrationLink.href = informationUrl;
      infomrationLink.download = `Information-${data.invoiceNumber || "draft"}.pdf`;
      infomrationLink.click();

      //cleanup
      // Cleanup
      URL.revokeObjectURL(reportUrl);
      URL.revokeObjectURL(letterUrl);
      URL.revokeObjectURL(informationUrl);
    }, 200);
  } catch (error) {
    console.error("Error to generate pdfs", error);
  }
}
