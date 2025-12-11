import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 32,
    backgroundColor: "#fef9ec",
    fontSize: 12,
    fontFamily: "Helvetica",
    color: "#2d2218",
  },
  header: {
    borderBottom: "2 solid #d8b262",
    paddingBottom: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 700,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    textAlign: "center",
    color: "#9a7b32",
  },
  section: {
    marginBottom: 18,
  },
  sectionHeading: {
    fontSize: 16,
    marginBottom: 6,
    color: "#7c4f1c",
  },
  paragraph: {
    lineHeight: 1.6,
    textAlign: "justify",
  },
  bulletList: {
    marginTop: 6,
    marginLeft: 12,
    gap: 4,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 4,
  },
  bullet: {
    marginRight: 6,
  },
  footer: {
    marginTop: 24,
    fontSize: 10,
    textAlign: "center",
    color: "#8b7159",
  },
});

const coreIdeas = [
  "विचार चुंबकीय होते हैं और वे समान ऊर्जा को आकर्षित करते हैं।",
  "स्पष्ट और सकारात्मक इरादे ब्रह्मांड के साथ संवाद स्थापित करते हैं।",
  "कृतज्ञता भावनात्मक आवृत्ति को ऊँचा करती है और अवसरों को खींचती है।",
  "दृश्यात्मक कल्पना से इच्छित परिणाम मानसिक रूप से वास्तविक बन जाता है।",
  "विश्वास और कार्य का संतुलन इच्छाओं को वास्तविकता में बदलता है।",
];

const actionPlan = [
  "हर सुबह अपने लक्ष्य की तीन पंक्तियाँ लिखें और उन्हें महसूस करें।",
  "कृतज्ञता जर्नल में प्रतिदिन पाँच धन्यवाद लिखें।",
  "नकारात्मक विचार आते ही उन्हें सकारात्मक पुष्टि से बदलें।",
  "अपने लक्ष्य से जुड़ी छोटी लेकिन ठोस कार्रवाई प्रतिदिन करें।",
  "विश्वास को मजबूत करने के लिए प्रेरणादायी सामग्री सुनें या पढ़ें।",
];

export function SecretBookDocument() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>द सीक्रेट - सारांश</Text>
          <Text style={styles.subtitle}>
            आकर्षण के सिद्धांत पर आधारित प्रेरक मार्गदर्शिका
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>सार का सारांश</Text>
          <Text style={styles.paragraph}>
            रोंडा बर्न की पुस्तक “द सीक्रेट” आकर्षण के सिद्धांत पर केंद्रित है। यह
            बताती है कि हमारे विचार और भावनाएँ हमारे जीवन में घटने वाली घटनाओं का
            आधार बनती हैं। सकारात्मक सोच और स्पष्ट इरादे ब्रह्मांड को संकेत देते हैं,
            जिससे समान ऊर्जा वापस लौटती है। पुस्तक का मुख्य संदेश यह है कि हम जिस पर
            ध्यान केंद्रित करते हैं, उसे ही आकर्षित करते हैं।
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>मुख्य विचार</Text>
          <View style={styles.bulletList}>
            {coreIdeas.map((idea, index) => (
              <View key={`idea-${index}`} style={styles.bulletItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.paragraph}>{idea}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>व्यावहारिक अभ्यास</Text>
          <Text style={styles.paragraph}>
            पुस्तक पाठक को केवल सोचने के लिए प्रेरित नहीं करती, बल्कि दैनिक जीवन में
            लागू किए जा सकने वाले अभ्यासों पर भी जोर देती है। नीचे दिए गए अभ्यासों को
            अपनाकर कोई भी व्यक्ति अपनी मानसिकता और परिणामों में बदलाव ला सकता है।
          </Text>
          <View style={styles.bulletList}>
            {actionPlan.map((step, index) => (
              <View key={`action-${index}`} style={styles.bulletItem}>
                <Text style={styles.bullet}>→</Text>
                <Text style={styles.paragraph}>{step}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionHeading}>प्रेरणादायी उद्धरण</Text>
          <Text style={styles.paragraph}>
            “जब आप किसी चीज़ को चाहते हैं, तो पूरा ब्रह्मांड उसे पाने में आपकी मदद
            करने के लिए साज़िश करता है।” यह संदेश हमें अपने भीतर शक्ति खोजने के लिए
            प्रेरित करता है। विश्वास, कृतज्ञता और साहसिक कार्रवाई हमारे अनुभवों को
            पुनः परिभाषित करती है।
          </Text>
        </View>

        <Text style={styles.footer}>
          © {new Date().getFullYear()} द सीक्रेट प्रेरणा गाइड | निजी उपयोग के लिए
        </Text>
      </Page>
    </Document>
  );
}
