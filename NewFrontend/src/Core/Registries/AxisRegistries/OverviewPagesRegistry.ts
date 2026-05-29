import { Introduction } from "../../../Workspace/Components/7-OverviewPages/1-Introduction/Introduction";
import { Agenda } from "../../../Workspace/Components/7-OverviewPages/2-Agenda/Agenda";
import { FirstDescription } from "../../../Workspace/Components/7-OverviewPages/3-FirstDescription/FirstDescription";

export const OverviewPagesRegistry = {

    Introduction,
    Agenda,
    FirstDescription,

} as const;

export type PageKey = keyof typeof OverviewPagesRegistry;