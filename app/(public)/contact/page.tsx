import ContactClient from "@/components/ContactClient";

export const metadata = {
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
  title: "Contact",
  description: "Get in touch with CVS Charan.",
};

export default function ContactPage() {
  return <ContactClient />;
}
