import classNames from "classnames";
import LoadingImage from "@/components/atoms/loading-image/loading-image";
import React, { FC } from "react";
import "./project-feature.scss";
import { useTranslations } from "next-intl";

interface ProjectFeatureProps {
  title: string;
  desc: string;
  imageUrl: string;
  imageAlt: string;
  variant?: "default" | "left" | "right";
}

const ProjectFeature: FC<ProjectFeatureProps> = ({
  title,
  desc,
  imageUrl,
  imageAlt,
  variant = "default",
}) => {
  const t = useTranslations();
  return (
    <div
      className={classNames("project-feature", `project-feature--${variant}`)}
    >
      <div className="project-feature__title-desc">
        <p className="project-feature__title">{t(title)}</p>
        <p className="project-feature__desc">{t(desc)}</p>
      </div>
      <div className="project-feature__image-wrapper">
        <LoadingImage
          className="project-feature__image"
          src={imageUrl}
          alt={t(imageAlt)}
          sizes="(min-width: 680px) 640px, 100vw"
        />
      </div>
    </div>
  );
};

export default ProjectFeature;
export type { ProjectFeatureProps };
