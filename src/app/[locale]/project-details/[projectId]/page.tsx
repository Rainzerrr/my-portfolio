import data from "@/app/[locale]/data";
import ProjectDetails, {
  ProjectDetailsProps,
} from "@/components/pages/project-details/project-details";

import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async ({
  params,
}: {
  params: { projectId: string; locale: string };
}) => {
  const projectData: ProjectDetailsProps | undefined = data.projectDetails.find(
    (project) => {
      return project.title == decodeURIComponent(params.projectId);
    },
  );
  if (!projectData) redirect("/404");
  const t = await getTranslations({ locale: params.locale });
  return {
    title: `${projectData.title} - ${t("metadata.site-name")}`,
    description: t(projectData.description),
  };
};

const page = ({ params }: { params: { projectId: string } }) => {
  const { projectId } = params;

  const retrieveProjectDetailsProps = (projectTitle: string | undefined) => {
    return data.projectDetails.find((project) => {
      return project.title == projectTitle;
    });
  };

  const projectData = retrieveProjectDetailsProps(
    decodeURIComponent(projectId || ""),
  );
  if (projectData) return <ProjectDetails {...projectData} />;
  redirect("/404");
};

export default page;
