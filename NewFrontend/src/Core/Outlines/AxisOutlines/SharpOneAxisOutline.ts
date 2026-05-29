import type { PageKey } from "../../Registries/AxisRegistries/PagesRegistry";

export const SharpOneAxisOutline: {
  path: string;
  page: PageKey;
  props?: Record<string, unknown>;
}[] = [
  {
    path: "/",
    page: "Introduction",
    props: {},
  },
  {
    path: "/user-setup",
    page: "UserSetup",
    props: {},
  },
  {
    path: "/secret-setup",
    page: "SecretSetup",
    props:{},
  },
  {
    path: "/create-join",
    page: "CreateJoin",
    props: {},
  },
  {
    path: "/waiting",
    page: "Waiting",
    props: {},
  },
  {
    path: "/pc-desktop",
    page: "PCDesktop",
    props: {},
  }
];