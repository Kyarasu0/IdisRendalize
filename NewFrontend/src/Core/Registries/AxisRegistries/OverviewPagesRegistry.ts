import { Introduction } from "../../../Workspace/Components/7-OverviewPages/1-Introduction/Introduction";
export const OverviewPagesRegistry = {

    Introduction,

} as const;

export type PageKey = keyof typeof OverviewPagesRegistry;