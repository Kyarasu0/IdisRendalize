import { Introduction } from "../../../Workspace/Components/7-OverviewPages/1-Introduction/Introduction";
import { Agenda } from "../../../Workspace/Components/7-OverviewPages/2-Agenda/Agenda";
import { FirstDescription } from "../../../Workspace/Components/7-OverviewPages/3-FirstDescription/FirstDescription";
import { Experiences } from "../../../Workspace/Components/7-OverviewPages/4-Experiences/Experiences";
import { Focused1 } from "../../../Workspace/Components/7-OverviewPages/5-Focused1/Focused1";
import { Focused2 } from "../../../Workspace/Components/7-OverviewPages/5-Focused2/Focused2";
import { Focused3 } from "../../../Workspace/Components/7-OverviewPages/5-Focused3/Focused3";
import { SecondDescription } from "../../../Workspace/Components/7-OverviewPages/6-SecondDescription/SecondDescription";
import { Sharp1 } from "../../../Workspace/Components/7-OverviewPages/7-Sharp1/Sharp1";
import { Sharp2 } from "../../../Workspace/Components/7-OverviewPages/8-Sharp2/Sharp2";
import { Sharp3 } from "../../../Workspace/Components/7-OverviewPages/9-Sharp3/Sharp3";

export const OverviewPagesRegistry = {

    Introduction,
    Agenda,
    FirstDescription,
    Experiences,
    Focused1,
    Focused2,
    Focused3,
    SecondDescription,
    Sharp1,
    Sharp2,
    Sharp3,

} as const;

export type PageKey = keyof typeof OverviewPagesRegistry;