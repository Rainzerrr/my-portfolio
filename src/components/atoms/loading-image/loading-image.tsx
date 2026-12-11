"use client";
import React, { FC, useState } from "react";
import Image, { ImageProps } from "next/image";
import classNames from "classnames";
import "./loading-image.scss";

/**
 * next/image en mode `fill` avec un skeleton animé pendant le chargement
 * et un fondu à l'apparition. Le parent doit être en `position: relative`.
 * Qualité 90 par défaut : nette sur les captures d'écran avec du texte.
 */
const LoadingImage: FC<Omit<ImageProps, "fill">> = ({
  className,
  alt,
  onLoad,
  quality = 90,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded && <span className="loading-image__skeleton" aria-hidden />}
      <Image
        {...props}
        alt={alt}
        fill
        quality={quality}
        className={classNames(
          "loading-image",
          isLoaded && "loading-image--loaded",
          className
        )}
        onLoad={(event) => {
          setIsLoaded(true);
          onLoad?.(event);
        }}
      />
    </>
  );
};

export default LoadingImage;
