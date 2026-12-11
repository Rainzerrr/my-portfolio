import HomepageIntroBackground from "@/components/blocks/homepage-intro-background/homepage-intro-background";
import Homepage from "@/components/pages/homepage/homepage";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async ({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> => {
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: `${t("home")} - ${t("site-name")}`,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `https://rayan-ainouche.dev`,
    },
  };
};

export default async function page() {
  return (
    <>
      <HomepageIntroBackground />
      <Homepage />
    </>
  );
}
