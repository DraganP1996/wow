import { useGetMediaPathQuery } from "../api/wowApi";

export const useMediaQueryUrl = () => {
  const { data } = useGetMediaPathQuery();

  if (!data) throw new Error("Media query base url not available");

  return data;
};
