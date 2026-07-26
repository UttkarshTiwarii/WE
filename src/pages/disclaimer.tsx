import { useLocation } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function Disclaimer() {
    const [, setLocation] = useLocation();

    return (
        <div className="min-h-[100dvh] bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Back Button */}
                <button
                    onClick={() => setLocation('/')}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
                    data-testid="link-disclaimer-back"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Home
                </button>

                {/* English Disclaimer */}
                <section className="mb-12">
                    <h1 className="text-3xl font-serif font-bold text-foreground mb-6">
                        Disclaimer
                    </h1>
                    <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                        <p>
                            This website is a <strong>private demo</strong> created solely for
                            evaluation and portfolio purposes. It is <strong>not</strong> an
                            official business website and does not represent a live or
                            operational e-commerce platform.
                        </p>
                        <p>
                            All product images, descriptions, pricing, and other content
                            displayed on this site are for <strong>demonstration only</strong>.
                            They may not reflect actual inventory, availability, or pricing of
                            any real business entity.
                        </p>
                        <p>
                            No transactions, orders, or financial exchanges are facilitated
                            through this website. Any attempt to purchase, add to cart, or
                            interact with checkout functionality will not result in a real
                            transaction.
                        </p>
                        <p>
                            The name "Women Ethnic by HARDEV nx" and related branding are used
                            strictly for demonstrative purposes. This demo is not affiliated
                            with, endorsed by, or representative of any actual business
                            operating under similar names.
                        </p>
                        <p>
                            If you have any questions about this disclaimer or the nature of
                            this website, please contact the developer at{' '}
                            <a
                                href="mailto:info.usherstack@gmail.com"
                                className="text-primary hover:underline"
                            >
                                info.usherstack@gmail.com
                            </a>
                            .
                        </p>
                    </div>
                </section>

                {/* Hindi Disclaimer */}
                <section className="border-t border-border pt-8">
                    <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                        अस्वीकरण (Disclaimer)
                    </h2>
                    <div
                        className="prose prose-sm max-w-none text-muted-foreground space-y-4"
                        dir="ltr"
                    >
                        <p>
                            यह वेबसाइट एक <strong>निजी डेमो</strong> है जो केवल मूल्यांकन और
                            पोर्टफोलियो उद्देश्यों के लिए बनाई गई है। यह <strong>नहीं</strong>{' '}
                            है कोई आधिकारिक व्यावसायिक वेबसाइट और न ही यह किसी लाइव या
                            संचालनशील ई-कॉमर्स प्लेटफॉर्म का प्रतिनिधित्व करती है।
                        </p>
                        <p>
                            इस साइट पर प्रदर्शित सभी उत्पाद चित्र, विवरण, मूल्य निर्धारण और
                            अन्य सामग्री केवल <strong>प्रदर्शन उद्देश्यों</strong> के लिए है।
                            यह किसी वास्तविक व्यावसायिक इकाई की वास्तविक सूची, उपलब्धता या
                            मूल्य निर्धारण को प्रतिबिंबित नहीं कर सकते हैं।
                        </p>
                        <p>
                            इस वेबसाइट के माध्यम से कोई लेन-देन, ऑर्डर या वित्तीय आदान-प्रदान
                            नहीं किया जाता है। खरीदारी करने, कार्ट में जोड़ने या चेकआउट
                            कार्यक्षमता के साथ बातचीत करने के किसी भी प्रयास के परिणामस्वरूप
                            कोई वास्तविक लेन-देन नहीं होगा।
                        </p>
                        <p>
                            "Women Ethnic by HARDEV nx" नाम और संबंधित ब्रांडिंग का उपयोग केवल
                            प्रदर्शनात्मक उद्देश्यों के लिए किया गया है। यह डेमो किसी भी समान
                            नाम से संचालित किसी वास्तविक व्यवसाय से संबद्ध, समर्थित या
                            प्रतिनिधि नहीं है।
                        </p>
                        <p>
                            यदि आपके पास इस अस्वीकरण या इस वेबसाइट की प्रकृति के बारे में कोई
                            प्रश्न हैं, तो कृपया डेवलपर से{' '}
                            <a
                                href="mailto:info.usherstack@gmail.com"
                                className="text-primary hover:underline"
                            >
                                info.usherstack@gmail.com
                            </a>{' '}
                            पर संपर्क करें।
                        </p>
                    </div>
                </section>

                {/* Footer spacer */}
                <div className="mt-12 pt-8 border-t border-border text-center">
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} — Private Demo for Evaluation Purposes Only
                    </p>
                </div>
            </div>
        </div>
    );
}

