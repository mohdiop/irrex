import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactScreen from "@/components/ContactScreen";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return { title: t("metaTitle") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main className="pt-[72px]">
        <ContactScreen />
      </main>
      <Footer />
    </>
  );
}
