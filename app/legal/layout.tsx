import ComingSoonProvider from "@/components/comingSoon/ComingSoonProvider";
import ContactProvider from "@/components/contact/ContactProvider";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function LegalLayout({ children }: LayoutProps<"/legal">) {
  return (
    <ContactProvider>
      <ComingSoonProvider>
        <Header />
        <main>{children}</main>
        <Footer />
      </ComingSoonProvider>
    </ContactProvider>
  );
}
