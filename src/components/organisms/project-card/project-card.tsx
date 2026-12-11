"use client";
import React, { CSSProperties, FC } from "react";
import Badge, { BadgeProps } from "@/components/molecules/badge/badge";
import LoadingImage from "@/components/atoms/loading-image/loading-image";
import Button, { ButtonProps } from "@/components/molecules/button/button";
import classNames from "classnames";
import { Link, useRouter } from "@/i18n/routing";
import { ProjectProps } from "@/app/[locale]/data";
import "./project-card.scss";
import { useTranslations } from "next-intl";

interface ProjectCardProps extends ProjectProps {
  className?: string;
  redirectUrl: string;
  button: ButtonProps;
  variant: "default" | "emphasized";
  style?: CSSProperties;
  onClick?: () => void;
}

const ProjectCard: FC<ProjectCardProps> = ({
  className,
  title,
  details,
  badges,
  imageUrl,
  imageAlt,
  redirectUrl,
  button,
  variant = "emphasized",
  style,
  onClick = () => null,
}) => {
  const { push } = useRouter();
  const t = useTranslations();
  const renderProjectCardBadges = (badge: BadgeProps) => {
    return <Badge key={badge.label} {...badge} />;
  };

  // Toujours le même élément (un lien) : changer de balise après l'hydratation
  // détruisait la carte et rechargeait son image. Sur desktop, le clic ouvre
  // la modale ; sur mobile, il navigue vers la page du projet.
  return (
    <Link
      style={style}
      href={redirectUrl}
      onClick={(e) => {
        const clickedElement = e.target as HTMLElement;
        if (clickedElement.closest(".project-card__button")) {
          e.preventDefault(); // le bouton gère lui-même la navigation
          return;
        }
        if (window.matchMedia("(min-width: 1024px)").matches) {
          e.preventDefault();
          onClick();
        }
      }}
      className={classNames(
        "project-card",
        `project-card--${variant}`,
        className
      )}
    >
      <div className="project-card__image">
        <LoadingImage
          src={imageUrl}
          alt={t(imageAlt)}
          sizes={
            variant === "emphasized"
              ? "(min-width: 680px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, 320px"
          }
        />
      </div>

      <div className="project-card__infos-button">
        <div className="project-card__infos">
          <div className="project-card__infos__title-details">
            <p className="project-card__infos__details">{t(details)}</p>

            <p className="project-card__infos__title">{title}</p>
          </div>

          <div className="project-card__infos__badges">
            {badges.map(renderProjectCardBadges)}
          </div>
        </div>

        <Button
          className="project-card__button"
          {...button}
          onClick={() => push(redirectUrl)}
        />
      </div>
    </Link>
  );
};

export default ProjectCard;
export type { ProjectCardProps };
