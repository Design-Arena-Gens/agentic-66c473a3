import dynamic from "next/dynamic";

const PdfDownloadButton = dynamic(
  () =>
    import("../components/pdf/PdfDownloadButton").then(
      (mod) => mod.PdfDownloadButton,
    ),
  { ssr: false },
);

const highlights = [
  {
    title: "सोच की शक्ति",
    description:
      "आपकी सोच ब्रह्मांड को संदेश देती है। सकारात्मक भावनाएँ और स्पष्ट इरादे आपकी आवृत्ति को उच्च बनाते हैं।",
  },
  {
    title: "आकर्षण का नियम",
    description:
      "जैसा आप महसूस करते हैं और जिस पर ध्यान देते हैं, वैसा ही आपके जीवन में आकर्षित होता है।",
  },
  {
    title: "कृतज्ञता का महत्व",
    description:
      "कृतज्ञता आपकी ऊर्जा को तुरंत बदलती है और नए अवसरों के द्वार खोलती है।",
  },
];

const affirmations = [
  "मैं अपनी इच्छाओं के योग्य हूँ और उन्हें पाने के लिए तैयार हूँ।",
  "ब्रह्मांड मेरी हर सकारात्मक भावना का जवाब देता है।",
  "मैं आज के लिए कृतज्ञ हूँ और भविष्य के लिए उत्साहित हूँ।",
];

export default function Page() {
  return (
    <main>
      <section className="hero">
        <div>
          <p className="eyebrow">स्वर्णिम सार</p>
          <h1>&ldquo;द सीक्रेट&rdquo; - हिंदी सारांश</h1>
          <p className="lead">
            आकर्षण का सिद्धांत हमारे विचारों, भावनाओं और क्रियाओं के बीच अदृश्य पुल है। यह सारांश आपको पुस्तक की मूल सीखों को तेजी से समझने और अपनी दिनचर्या में लागू करने में मदद करेगा।
          </p>
          <div className="cta-row">
            <PdfDownloadButton />
            <span className="note">हस्तनिर्मित पीडीएफ जिसमें सुरुचिपूर्ण लेआउट और अभ्यास पृष्ठ शामिल हैं।</span>
          </div>
        </div>
      </section>

      <section className="grid three">
        {highlights.map((item) => (
          <article key={item.title} className="card">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </article>
        ))}
      </section>

      <section className="chapter">
        <header>
          <h2>गहराई से समझें</h2>
          <p>
            पुस्तक बताती है कि हमारे विचार चुंबकीय होते हैं। जब हम अपने लक्ष्य, संबंध और स्वास्थ्य के बारे में सकारात्मक दृष्टि रखते हैं, तो हम धीरे-धीरे वैसी ही परिस्थितियाँ आकर्षित करते हैं। यह केवल कल्पना नहीं बल्कि मानसिक और भावनात्मक अभ्यास है जो परिणामों को प्रभावित करता है।
          </p>
        </header>
        <div className="pillars">
          <div>
            <h3>कल्पना (Visualization)</h3>
            <p>
              प्रतिदिन पाँच मिनट अपने लक्ष्य को जीवंत अनुभव की तरह महसूस करें। संगीत, सुगंध या दृश्य सामग्रियों की मदद से संवेदनाएँ जाग्रत करें।
            </p>
          </div>
          <div>
            <h3>कृतज्ञता (Gratitude)</h3>
            <p>
              दिन की शुरुआत उन चीज़ों पर ध्यान देकर करें जिनके लिए आप शुक्रगुज़ार हैं। यह आपके मन को कमी से समृद्धि की ओर मोड़ता है।
            </p>
          </div>
          <div>
            <h3>विश्वास (Belief)</h3>
            <p>
              अपनी इच्छाओं को ऐसे स्वीकार करें जैसे वे पहले से पूरी हो चुकी हों। संदेह आने पर सकारात्मक पुष्टि दोहराएँ।
            </p>
          </div>
        </div>
      </section>

      <section className="affirmations">
        <h2>दैनिक पुष्टि</h2>
        <ul>
          {affirmations.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="footer">
        <p>© {new Date().getFullYear()} आकर्षण सिद्धांत मार्गदर्शिका — प्रेरित रहें और साझा करें।</p>
      </section>
    </main>
  );
}
