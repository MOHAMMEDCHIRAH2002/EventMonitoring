import { UserIdentities } from "../../core/common/user-identities.class";
import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [
    {
        id: 1,
        label: 'menu',
        isTitle: true,
    },
    {
        id: 1.1,
        label: 'Gestion des arrêts',
        icon: 'wrench',
        link: '/events',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.DownTimeEventEditor]
    },
    {
        id: 1.2,
        label: 'Dashboard',
        icon: 'bar-chart-4',
        link: '/dashboard',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.DownTimeEventEditor]
    },
    {
        id: 1.3,
        label: 'Gestion des analyses laboratoire',
        icon: 'sheet',
        link: '/labdata/add',
        parentId: 1,
        allowedRoles: [UserIdentities.Admin, UserIdentities.LabDataEditor]
    },
    {
        id: 1.4,
        label: 'Gestion des données manuelles',
        icon: 'pen',
        link: '/manualdata/add',
        parentId: 1,    
        allowedRoles: [UserIdentities.Admin, UserIdentities.ManualDataEditor]
    },
    {
        id: 1.5,
        label: 'help',
        icon: 'messages-square',
        link: '/apps-chat',
        parentId: 1
    }
]