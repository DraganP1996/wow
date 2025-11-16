import type { FC } from "react";

import { useMediaQueryUrl } from "@/shared/hooks";

type ImageWithBaseUrlProps = Omit<React.ComponentPropsWithoutRef<"img">, "src"> & { path: string };

export const ImageWithBaseUrl: FC<ImageWithBaseUrlProps> = ({ path, ...props }) => {
  const baseUrl = useMediaQueryUrl();

  return <img src={`${baseUrl}/${path}`} {...props} />;
};
