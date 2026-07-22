import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image,
} from "@react-pdf/renderer";
import logoKia from "../assets/kia_logo.png";

// FONT – same as in LetterTemplate (you can refactor to a shared file later)
Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf",
      fontWeight: "normal",
    },
    {
      src: "https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf",
      fontWeight: "bold",
    },
  ],
});

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    padding: 40,
    fontFamily: "Roboto",
    fontSize: 11,
    lineHeight: 1.4,
  },

  // Header with logo + company info
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 30,
  },
  companyLogo: {
    width: 80,
  },
  logoImage: {
    width: 180,
  },
  companyInfo: {
    fontSize: 9,
    color: "#05141F",
    textAlign: "right",
    lineHeight: 1.3,
  },

  title: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    textDecoration: "underline",
  },

  introParagraph: {
    fontSize: 10,
    marginBottom: 20,
    textAlign: "center",
  },

  // Generic row (label + value)
  row: {
    flexDirection: "row",
    marginBottom: 4,
  },
  label: {
    width: 200,
    fontWeight: "bold",
  },
  value: {
    flex: 1,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 14,
    marginBottom: 14,
  },

  paragraph: {
    fontSize: 11,
    marginBottom: 6,
    textAlign: "justify",
  },

  listItem: {
    flexDirection: "row",
    marginBottom: 4,
  },
  bullet: {
    width: 10,
  },
  listText: {
    flex: 1,
    fontSize: 11,
    textAlign: "justify",
  },

  signaturesContainer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  signatureBlock: {
    width: "48%",
    fontSize: 11,
  },
  signatureLabel: {
    marginBottom: 10,
    fontWeight: "bold",
  },
  signatureLine: {
    marginTop: 16,
  },

  singleSignatureBlock: {
    marginTop: 20,
    fontSize: 11,
  },

  // Optional footer (if you want it consistent with LetterTemplate)
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#999999",
  },
});

const currentDate = new Date().toLocaleDateString("sk-SK");

const dataForForm = {
  tradeUnion: "Čech Martin, Kostolný Pavol, Buda Peter",
  employeeRelation: "Beáta Lipková",
  profession: "Operator",
};

// You can expand this type as needed
// Example fields based on the Word document
// meetingDate: "08. 12. 2025", meetingPlace: "Kia Slovakia s. r. o." etc.

const InformationAboutChzp = ({ data }) => {
  if (!data) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <Text>No data provided</Text>
        </Page>
      </Document>
    );
  }

  const {
    clientName,
    responsibilityName,
    CHZP_Location_shop,
    CHZP_Location_line,
    CHZP_Factor,
    CHZP_Detection,
    CHZP_confirmation,
    clientTimeOfExposure,
    CHZP_Description,
  } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.companyLogo}>
            <Image src={logoKia} style={styles.logoImage} />
          </View>
          <View style={styles.companyInfo}>
            <Text>Kia Slovakia s. r. o.</Text>
            <Text>
              Sv. Jána Nepomuckého 1282/1, 013 01 Teplička nad Váhom / Slovensko
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>Informovanie o chorobe z povolania</Text>

        {/* Intro paragraph – taken from the Word document */}
        <Text style={styles.introParagraph}>
          V zmysle zákona č. 124/2006 § 7 ods. 8 písm. e, a časti G bod 3.1
          Poskytovanie informácií platnej Kolektívnej zmluvy 2020-2026
          zamestnávateľ poskytuje potrebné informácie o vzniknutej chorobe z
          povolania.
        </Text>

        {/* Date & place */}
        <View style={styles.row}>
          <Text style={styles.label}>Dátum:</Text>
          <Text style={styles.value}>{currentDate ?? "missing data"}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Miesto:</Text>
          <Text style={styles.value}>Kia Slovakia a.s</Text>
        </View>

        {/* Participants */}
        <View style={styles.row}>
          <Text style={styles.label}>Za stranu zamestnávateľa:</Text>
          <Text style={styles.value}>
            {responsibilityName ?? "missing data"},{" "}
            {dataForForm.employeeRelation ?? "missing data"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Za stranu odborovej organizácie:</Text>
          <Text style={styles.value}>
            {dataForForm.tradeUnion ?? "missing data"}
          </Text>
        </View>

        {/* Section 1 */}
        <Text style={styles.sectionTitle}>
          1. Informácie týkajúce sa priznanej choroby z povolania
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>Meno zamestnanca s priznanou CHzP:</Text>
          <Text style={styles.value}>{clientName}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Pracovisko:</Text>
          <Text
            style={styles.value}
          >{`${CHZP_Location_shop}, ${CHZP_Location_line}`}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Pracovné zaradenie:</Text>
          <Text style={styles.value}>
            {dataForForm.profession ?? "missing data"}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Dátum prvého zistenia:</Text>
          <Text style={styles.value}>{CHZP_Detection ?? "data missing"}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Dátum uznania:</Text>
          <Text style={styles.value}>
            {CHZP_confirmation ?? "missing data"}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Dĺžka trvania pracovného pomeru:</Text>
          <Text style={styles.value}>
            {clientTimeOfExposure ?? "missing data"} (MM-YY)
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Druh priznanej choroby:</Text>
          <Text style={styles.value}>{CHZP_Description ?? "missing data"}</Text>
        </View>

        {/* Section 2 */}
        <Text style={styles.sectionTitle}>
          2. Príčina priznanej choroby z povolania:
        </Text>
        <Text style={styles.paragraph}>
          Na základe skutočností uvedených v Zázname zo šetrenia návrhu
          podozrenia na vznik profesionálneho ochorenia u zamestnanca a
          hygienickom prieskume pracoviska zo strany RUVZ so sídlom v Žiline
          zamestnávateľ v spolupráci s PZS určil ako príčinu vzniku choroby z
          povolania nedostatok osobných predpokladov zamestnanca.
        </Text>
        <Text style={styles.paragraph}>
          10. Nedostatok osobných predpokladov – bežné pracovné riziko
        </Text>

        {/* Section 3 – bullet list of findings */}
        <Text style={styles.sectionTitle}>3. Zistené nedostatky</Text>

        <View style={styles.listItem}>
          <Text style={styles.bullet}>-</Text>
          <Text style={styles.listText}>
            Pri vyšetrovaní udalosti neboli zistené porušenia právnych predpisov
            a ostatných predpisov na zaistenie bezpečnosti a ochrany zdravia pri
            práci v príčinnej súvislosti s udalosťou.
          </Text>
        </View>

        <View style={styles.listItem}>
          <Text style={styles.bullet}>-</Text>
          <Text style={styles.listText}>
            Zamestnávateľ si plní povinnosti na úseku BOZP - prideľuje pri práci
            zamestnancom predpísané OOPP, vyžaduje ich používanie, vykonáva
            kontroly, zabezpečuje školenia v stanovených termínoch a poskytuje
            zamestnancom príslušné lekárske prehliadky.
          </Text>
        </View>

        <View style={styles.listItem}>
          <Text style={styles.bullet}>-</Text>
          <Text style={styles.listText}>
            Pre zníženie expozície zamestnancov faktorom pracovného prostredia
            ako je zvýšená fyzická záťaž (predovšetkým v oblasti neprijateľných
            pracovných polôh, ručnej manipulácie s bremenami, lokálnej svalovej
            záťaže), hluk, vibrácie, pevný aerosól zaviedol systém riadenej
            jednotnej rotácie tak, aby znížil pôsobenie jednotlivých faktorov a
            nedochádzalo k prekračovaniu legislatívou stanovených limitov.
          </Text>
        </View>

        {/* Section 4 – measures */}
        <Text style={styles.sectionTitle}>4. Opatrenia zamestnávateľa</Text>

        <Text style={styles.paragraph}>
          Usporiadal a vybavil pracoviská a miesta výkonu práce v súlade s
          ergonomickými zásadami a požiadavkami fyziológie práce.
        </Text>
        <Text style={styles.paragraph}>
          Zabezpečil organizačné a to režim práce a odpočinku – rotovanie.
        </Text>
        <Text style={styles.paragraph}>
          Zabezpečil zdravotný dohľad, ktorým je posúdenie zdravotnej
          spôsobilosti zamestnancov na vykonávanie danej práce.
        </Text>
        <Text style={styles.paragraph}>
          K dispozícii fyzioterapeutické zariadenie (individuálne terapie alebo
          cvičenia v prípade vzniku zdravotných problémov).
        </Text>

        {/* Signatures */}
        <View style={styles.signaturesContainer}>
          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Za odborovú organizáciu:</Text>
            <Text style={styles.signatureLine}>
              ........................................................
            </Text>
            <Text style={styles.signatureLine}>
              ........................................................
            </Text>
          </View>

          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Za zamestnávateľa:</Text>
            <Text style={styles.signatureLine}>
              ........................................................
            </Text>
            <Text style={styles.signatureLine}>
              ........................................................
            </Text>
          </View>
        </View>

        <View style={styles.singleSignatureBlock}>
          <Text style={styles.signatureLabel}>Oboznámenie vykonal:</Text>
          <Text style={styles.signatureLine}>
            Mgr.{responsibilityName ?? "missing data"}
          </Text>
        </View>

        {/* Optional footer – same text as LetterTemplate if you like */}
        {/* <Text style={styles.footer}>Movement that inspires</Text> */}
      </Page>
    </Document>
  );
};

export default InformationAboutChzp;
