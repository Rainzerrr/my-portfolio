import ProjectHub from "@/components/pages/project-hub/project-hub";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import React from "react";
import data from "../data";

export const generateMetadata = async ({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> => {
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    title: `${t("projects")} - ${t("site-name")}`,
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `https://rayan-ainouche.dev/projects`,
    },
  };
};

const page = () => {
  return <ProjectHub projectCards={[...data.projectDetails]} />;
};

export default page;
