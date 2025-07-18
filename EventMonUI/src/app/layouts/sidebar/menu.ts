import { UserIdentities } from "../../core/common/user-identities.class";
import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [
    {
        id: 1,
        label: 'MENU.TITLE', // Changed to translation key
        isTitle: true,
    },
    {
        id: 1.1,
        label: 'MENU.DOWNTIME_MANAGEMENT', // Changed to translation key
        icon: 'wrench',
        link: '/events',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.DownTimeEventEditor]
    },
    {
        id: 1.2,
        label: 'MENU.DASHBOARD', // Changed to translation key
        icon: 'bar-chart-4',
        link: '/dashboard',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.DownTimeEventEditor]
    },
    {
        id: 1.3,
        label: 'MENU.LAB_ANALYSIS_MANAGEMENT', // Changed to translation key
        icon: 'sheet',
        link: '/labdata/add',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.LabDataEditor]
    },
    {
        id: 1.4,
        label: 'MENU.MANUAL_DATA_MANAGEMENT', // Changed to translation key
        icon: 'pen',
        link: '/manualdata/add',
        parentId: 1,    
        allowedRoles: [UserIdentities.Admin, UserIdentities.ManualDataEditor]
    },
    {
        id: 1.5,
        label: 'MENU.HELP', // Changed to translation key
        icon: 'messages-square',
        link: '/apps-chat',
        parentId: 1
    }
]