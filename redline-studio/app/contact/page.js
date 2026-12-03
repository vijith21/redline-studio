import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";

export const metadata = { title: "Contact", description: "Tell us about your project." };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" text="New project, partnership or just a question? We'd like to hear from you." />
      <ContactSection />
    </>
  );
}
