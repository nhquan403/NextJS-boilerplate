export type SiteConfig = typeof siteConfig;

const paths = {
  home: () => "/",
  notFound: () => "/404",
};

export const siteConfig = {
  paths,
};
