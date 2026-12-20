export type Partner = {
  id: string;
  title: string;
  description: string;
  href: `https://${string}`;
  buttonLabel: string;
  kind: "affiliate" | "sponsor";
  discountCode?: string;
  logo?: `/${string}`;
  offers?: string[];
  disclosure: string;
};
