import { MenuItem } from "./menu.model";

export const MENU_: MenuItem[] = [
    {
        id: 0,
        label: 'menu',
        isTitle: true,
    },
    {
        id: 1,
        label: 'dashboards',
        icon: 'monitor-dot',
        subItems: [
            {
                id: 1.1,
                label: 'analytics',
                link: '/',
                parentId: 1
            },
            {
                id: 1.2,
                label: 'ecommerce',
                link: '/',
                parentId: 1
            },
            {
                id: 1.3,
                label: 'email',
                link: '/',
                parentId: 1
            },
            {
                id: 1.4,
                label: 'hr',
                link: '/',
                parentId: 1
            },
            {
                id: 1.5,
                label: 'social',
                link: '/',
                parentId: 1
            },
        ]
    },
    {
        id: 1_1,
        label: 'landing-page',
        icon: 'picture-in-picture-2',
        subItems: [
            {
                id: 1_1.1,
                label: 'one-page',
                link: '/',
                parentId: 1
            },
            {
                id: 1_1.2,
                label: 'product',
                link: '/',
                parentId: 1
            }
        ]
    },
    {
        id: 2,
        label: 'apps',
        isTitle: true,
    },
    {
        id: 2.1,
        label: 'chat',
        icon: 'messages-square',
        link: '/',
        parentId: 2
    },
    {
        id: 2.2,
        label: 'email',
        icon: 'mail',
        link: '/',
        parentId: 2
    },
    {
        id: 2.3,
        label: 'calendar',
        icon: 'calendar-days',
        parentId: 2,
        subItems: [
            {
                id: 2.4,
                label: 'default',
                link: '/',
                parentId: 2.3
            },
            {
                id: 2.5,
                label: 'month-grid',
                link: '/',
                parentId: 2.3
            },
            {
                id: 2.6,
                label: 'multi-month-stack',
                link: '/',
                parentId: 2.3
            }
        ]
    },
    {
        id: 2.7,
        label: 'ecommerce',
        icon: 'shopping-bag',
        parentId: 2,
        subItems: [
            {
                id: 2.8,
                label: 'products',
                parentId: 2.7,
                subItems: [
                    {
                        id: 2.9,
                        label: 'list-view',
                        link: '/',
                        parentId: 2.7
                    },
                    {
                        id: 2.10,
                        label: 'grid-view',
                        link: '/',
                        parentId: 2.7
                    },
                    {
                        id: 2.11,
                        label: 'Overview',
                        link: '/',
                        parentId: 2.7
                    },
                    {
                        id: 2.12,
                        label: 'Add New',
                        link: '/',
                        parentId: 2.7
                    },
                ]
            },
            {
                id: 2.13,
                label: 'Shopping-Cart',
                link: '/',
                parentId: 2
            },
            {
                id: 2.14,
                label: 'checkout',
                link: '/',
                parentId: 2
            },
            {
                id: 2.15,
                label: 'orders',
                link: '/',
                parentId: 2
            },
            {
                id: 2.16,
                label: 'Order Overview',
                link: '/',
                parentId: 2
            },
            {
                id: 2.17,
                label: 'sellers',
                link: '/',
                parentId: 2
            },

        ]
    },
    {
        id: 2.18,
        label: 'hr-management',
        icon: 'circuit-board',
        parentId: 2,
        subItems: [
            {
                id: 2.19,
                label: 'employees-list',
                link: '/',
                parentId: 2.18
            },
            {
                id: 2.20,
                label: 'holidays',
                link: '/',
                parentId: 2.18
            },
            {
                id: 2.21,
                label: 'leaves-manage',
                parentId: 2.18,
                subItems: [
                    {
                        id: 2.22,
                        label: 'by-employee',
                        link: '/',
                        parentId: 2.21
                    },
                    {
                        id: 2.23,
                        label: 'add-leave-employee',
                        link: '/',
                        parentId: 2.21
                    },
                    {
                        id: 2.24,
                        label: 'by-hr',
                        link: '/',
                        parentId: 2.21
                    },
                    {
                        id: 2.25,
                        label: 'add-leave-hr',
                        link: '/',
                        parentId: 2.21
                    },
                ]
            },
            {
                id: 2.26,
                label: 'attendance',
                parentId: 2,
                subItems: [
                    {
                        id: 2.27,
                        label: 'attendance-hr',
                        link: '/',
                        parentId: 2.26
                    },
                    {
                        id: 2.28,
                        label: 'main-attendance',
                        link: '/',
                        parentId: 2.26
                    },
                ]
            },
            {
                id: 2.29,
                label: 'department',
                link: '/',
                parentId: 2,
            },
            {
                id: 2.30,
                label: 'sales',
                parentId: 2,
                subItems: [
                    {
                        id: 2.31,
                        label: 'estimates',
                        link: '/',
                        parentId: 2.30
                    },
                    {
                        id: 2.32,
                        label: 'payments',
                        link: '/',
                        parentId: 2.30
                    },
                    {
                        id: 2.33,
                        label: 'expenses',
                        link: '/',
                        parentId: 2.30
                    },
                ]
            },
            {
                id: 2.34,
                label: 'payroll',
                parentId: 2,
                subItems: [
                    {
                        id: 2.35,
                        label: 'employee-salary',
                        link: '/',
                        parentId: 2.34
                    },
                    {
                        id: 2.36,
                        label: 'payslip',
                        link: '/',
                        parentId: 2.34
                    },
                    {
                        id: 2.37,
                        label: 'create-payslip',
                        link: '/',
                        parentId: 2.34
                    },
                ]
            },

        ]
    },
    {
        id: 2.38,
        label: 'notes',
        icon: 'scroll-text',
        link: '/',
        parentId: 2,
    },
    {
        id: 2.39,
        label: 'social',
        icon: 'radio-tower',
        parentId: 2,
        subItems: [
            {
                id: 2.40,
                label: 'friends',
                link: '/',
                parentId: 2.39,
            },
            {
                id: 2.41,
                label: 'event',
                link: '/',
                parentId: 2.39,
            },
            {
                id: 2.42,
                label: 'watch-video',
                link: '/',
                parentId: 2.39,
            },
            {
                id: 2.43,
                label: 'marketplace',
                link: '/',
                parentId: 2.39,
            },
        ]
    },
    {
        id: 2.44,
        label: 'invoices',
        icon: 'file-text',
        parentId: 2,
        subItems: [
            {
                id: 2.45,
                label: 'list-view',
                link: '/',
                parentId: 2.44,
            },
            {
                id: 2.46,
                label: 'add-new',
                link: '/',
                parentId: 2.44,
            },
            {
                id: 2.47,
                label: 'overview',
                link: '/',
                parentId: 2.44,
            },
        ]
    },
    {
        id: 2.48,
        label: 'users',
        icon: 'user',
        parentId: 2,
        subItems: [
            {
                id: 2.49,
                label: 'list-view',
                link: '/',
                parentId: 2.48,
            },
            {
                id: 2.50,
                label: 'grid-view',
                link: '/',
                parentId: 2.48,
            }
        ]
    },
    {
        id: 2,
        label: 'pages',
        isTitle: true,
    },
    {
        id: 3,
        label: 'authentication',
        icon: 'award',
        subItems: [
            {
                id: 3.1,
                label: 'login',
                parentId: 3,
                subItems: [
                    {
                        id: 3.2,
                        label: 'basic',
                        link: '/',
                        parentId: 3.1,
                    },
                    {
                        id: 3.3,
                        label: 'cover',
                        link: '/',
                        parentId: 3.1,
                    },
                    {
                        id: 3.4,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.1,
                    },
                    {
                        id: 3.5,
                        label: 'modern',
                        link: '/',
                        parentId: 3.1,
                    },
                ]
            },
            {
                id: 3.6,
                label: 'register',
                parentId: 3,
                subItems: [
                    {
                        id: 3.7,
                        label: 'basic',
                        link: '/',
                        parentId: 3.6,
                    },
                    {
                        id: 3.8,
                        label: 'cover',
                        link: '/',
                        parentId: 3.6,
                    },
                    {
                        id: 3.9,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.6,
                    },
                    {
                        id: 3.10,
                        label: 'modern',
                        link: '/',
                        parentId: 3.6,
                    },
                ]
            },
            {
                id: 3.11,
                label: 'verify-email',
                parentId: 3,
                subItems: [
                    {
                        id: 3.12,
                        label: 'basic',
                        link: '/',
                        parentId: 3.11,
                    },
                    {
                        id: 3.13,
                        label: 'cover',
                        link: '/',
                        parentId: 3.11,
                    },
                    {
                        id: 3.14,
                        label: 'modern',
                        link: '/',
                        parentId: 3.11,
                    },
                ]
            },
            {
                id: 3.15,
                label: 'two-steps',
                parentId: 3,
                subItems: [
                    {
                        id: 3.16,
                        label: 'basic',
                        link: '/',
                        parentId: 3.15,
                    },
                    {
                        id: 3.17,
                        label: 'cover',
                        link: '/',
                        parentId: 3.15,
                    },
                    {
                        id: 3.18,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.15,
                    },
                    {
                        id: 3.19,
                        label: 'modern',
                        link: '/',
                        parentId: 3.15,
                    },
                ]
            },
            {
                id: 3.20,
                label: 'logout',
                parentId: 3,
                subItems: [
                    {
                        id: 3.21,
                        label: 'basic',
                        link: '/',
                        parentId: 3.20,
                    },
                    {
                        id: 3.22,
                        label: 'cover',
                        link: '/',
                        parentId: 3.20,
                    },
                    {
                        id: 3.23,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.20,
                    },
                    {
                        id: 3.24,
                        label: 'modern',
                        link: '/',
                        parentId: 3.20,
                    },
                ]
            },
            {
                id: 3.25,
                label: 'reset-password',
                parentId: 3,
                subItems: [
                    {
                        id: 3.26,
                        label: 'basic',
                        link: '/',
                        parentId: 3.25,
                    },
                    {
                        id: 3.27,
                        label: 'cover',
                        link: '/',
                        parentId: 3.25,
                    },
                    {
                        id: 3.28,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.25,
                    },
                    {
                        id: 3.29,
                        label: 'modern',
                        link: '/',
                        parentId: 3.25,
                    },
                ]
            },
            {
                id: 3.30,
                label: 'create-password',
                parentId: 3,
                subItems: [
                    {
                        id: 3.31,
                        label: 'basic',
                        link: '/',
                        parentId: 3.30,
                    },
                    {
                        id: 3.32,
                        label: 'cover',
                        link: '/',
                        parentId: 3.30,
                    },
                    {
                        id: 3.33,
                        label: 'boxed',
                        link: '/',
                        parentId: 3.30,
                    },
                    {
                        id: 3.34,
                        label: 'modern',
                        link: '/',
                        parentId: 3.30,
                    },
                ]
            },
        ]
    },

    {
        id: 4,
        label: 'pages',
        icon: 'codesandbox',
        subItems: [
            {
                id: 4.1,
                label: 'account',
                link: '/',
                parentId: 4
            },
            {
                id: 4.2,
                label: 'settings',
                link: '/',
                parentId: 4
            },
            {
                id: 4.3,
                label: 'pricing',
                link: '/',
                parentId: 4
            },
            {
                id: 4.4,
                label: 'faqs',
                link: '/',
                parentId: 4
            },
            {
                id: 4.5,
                label: 'contact-us',
                link: '/',
                parentId: 4
            },
            {
                id: 4.6,
                label: 'coming-soon',
                link: '/',
                parentId: 4
            },
            {
                id: 4.5,
                label: 'error-pages',
                parentId: 4,
                subItems: [
                    {
                        id: 4.6,
                        label: '404-error',
                        link: '/',
                        parentId: 4.5
                    },
                    {
                        id: 4.7,
                        label: 'offline',
                        link: '/',
                        parentId: 4.5
                    },
                ]
            },
            {
                id: 4.8,
                label: 'maintenance',
                link: '/',
                parentId: 4
            },
        ]
    },
    {
        id: 5,
        label: 'components',
        isTitle: true,
    },
    {
        id: 5,
        label: 'ui-elements',
        icon: "life-buoy",
        subItems: [
            {
                id: 5.1,
                label: 'alerts',
                link: '/',
                parentId: 5
            },
            {
                id: 5.2,
                label: 'avatar',
                link: '/',
                parentId: 5
            },
            {
                id: 5.3,
                label: 'buttons',
                link: '/',
                parentId: 5
            },
            {
                id: 5.4,
                label: 'label',
                link: '/',
                parentId: 5
            },
            {
                id: 5.5,
                label: 'cards',
                link: '/',
                parentId: 5
            },
            {
                id: 5.6,
                label: 'collapse',
                link: '/',
                parentId: 5
            },
            {
                id: 5.7,
                label: 'countdown',
                link: '/',
                parentId: 5
            },
            {
                id: 5.8,
                label: 'drawer',
                link: '/',
                parentId: 5
            },
            {
                id: 5.9,
                label: 'dropdown',
                link: '/',
                parentId: 5
            },
            {
                id: 5.10,
                label: 'gallery',
                link: '/',
                parentId: 5
            },
            {
                id: 5.11,
                label: 'lists',
                link: '/',
                parentId: 5
            },
            {
                id: 5.12,
                label: 'notification',
                link: '/',
                parentId: 5
            },
            {
                id: 5.13,
                label: 'modal',
                link: '/',
                parentId: 5
            },
            {
                id: 5.14,
                label: 'spinners',
                link: '/',
                parentId: 5
            },
            {
                id: 5.15,
                label: 'timeline',
                link: '/',
                parentId: 5
            },
            {
                id: 5.16,
                label: 'progress-bar',
                link: '/',
                parentId: 5
            },
            {
                id: 5.17,
                label: 'tooltip',
                link: '/',
                parentId: 5
            },
            {
                id: 5.18,
                label: 'video',
                link: '/',
                parentId: 5
            }
        ]
    },
    {
        id: 6,
        label: 'plugins',
        icon: "package-plus",
        subItems: [
            {
                id: 6.1,
                label: 'sweetalert',
                link: '/',
                parentId: 6
            },
            {
                id: 6.2,
                label: 'simplebar',
                link: '/',
                parentId: 6
            },
            {
                id: 6.3,
                label: 'lightbox',
                link: '/',
                parentId: 6
            },
            {
                id: 6.4,
                label: 'swiper-slider',
                link: '/',
                parentId: 6
            },
            {
                id: 6.5,
                label: 'scroll-hint',
                link: '/',
                parentId: 6
            },
            {
                id: 6.6,
                label: 'video-player',
                link: '/',
                parentId: 6
            }
        ]
    },
    {
        id: 7,
        label: 'navigation',
        icon: "locate-fixed",
        link: '/',
        subItems: [
            {
                id: 7.1,
                label: 'navbar',
                link: '/',
                parentId: 7
            },
            {
                id: 7.2,
                label: 'tabs',
                link: '/',
                parentId: 7
            },
            {
                id: 7.3,
                label: 'breadcrumb',
                link: '/',
                parentId: 7
            },
            {
                id: 7.4,
                label: 'pagination',
                link: '/',
                parentId: 7
            }
        ]
    },
    {
        id: 8,
        label: 'forms',
        icon: 'file-text',
        subItems: [
            {
                id: 8.1,
                label: 'basic',
                link: '/',
                parentId: 8
            },
            {
                id: 8.2,
                label: 'validation',
                link: '/',
                parentId: 8
            },
            {
                id: 8.3,
                label: 'input-mask',
                link: '/',
                parentId: 78
            },
            {
                id: 8.4,
                label: 'select',
                link: '/',
                parentId: 8
            },
            {
                id: 8.5,
                label: 'checkbox-radio',
                link: '/',
                parentId: 8
            },
            {
                id: 8.6,
                label: 'switches',
                link: '/',
                parentId: 8
            },
            {
                id: 8.7,
                label: 'wizards',
                link: '/',
                parentId: 8
            },
            {
                id: 8.8,
                label: 'file-upload',
                link: '/',
                parentId: 8
            },
            {
                id: 8.9,
                label: 'date-picker',
                link: '/',
                parentId: 8
            },
            {
                id: 8.10,
                label: 'time-picker',
                link: '/',
                parentId: 8
            },
            {
                id: 8.11,
                label: 'color-picker',
                link: '/',
                parentId: 8
            },

            {
                id: 8.13,
                label: 'input-spin',
                link: '/',
                parentId: 8
            },
            {
                id: 8.14,
                label: 'clipboard',
                link: '/',
                parentId: 8
            },
            {
                id: 8.15,
                label: 'editor',
                parentId: 8,
                subItems: [
                    // {
                    //     id: 8.16,
                    //     label: 'balloon',
                    //     link: '/',
                    //     parentId: 8.15
                    // },
                    {
                        id: 8.17,
                        label: 'classic',
                        link: '/',
                        parentId: 8.15
                    },
                    // {
                    //     id: 8.18,
                    //     label: 'inline',
                    //     link: '/',
                    //     parentId: 8.15
                    // },
                ]
            }
        ]
    },
    {
        id: 9,
        label: 'tables',
        icon: 'table',
        subItems: [
            {
                id: 9.1,
                label: 'basic-tables',
                link: '/',
                parentId: 9
            },
            {
                id: 9.2,
                label: 'datatable-tables',
                link: '/',
                parentId: 9
            },
        ]
    },
    {
        id: 10,
        label: 'apexcharts',
        icon: 'pie-chart',
        subItems: [
            {
                id: 10.1,
                label: 'area',
                link: '/',
                parentId: 10
            },
            {
                id: 10.2,
                label: 'bar',
                link: '/',
                parentId: 10
            },
            {
                id: 10.3,
                label: 'boxplot',
                link: '/',
                parentId: 10
            },
            {
                id: 10.4,
                label: 'bubble',
                link: '/',
                parentId: 10
            },
            {
                id: 10.5,
                label: 'candlstick',
                link: '/',
                parentId: 10
            },
            {
                id: 10.6,
                label: 'column',
                link: '/',
                parentId: 10
            },
            {
                id: 10.7,
                label: 'funnel',
                link: '/',
                parentId: 10
            },
            {
                id: 10.8,
                label: 'heatmap',
                link: '/',
                parentId: 10
            },
            {
                id: 10.9,
                label: 'line',
                link: '/',
                parentId: 10
            },
            {
                id: 10.10,
                label: 'mixed',
                link: '/',
                parentId: 10
            },
            {
                id: 10.11,
                label: 'pie',
                link: '/',
                parentId: 10
            },
            {
                id: 10.12,
                label: 'polar-area',
                link: '/',
                parentId: 10
            },
            {
                id: 10.13,
                label: 'radar',
                link: '/',
                parentId: 10
            },
            {
                id: 10.14,
                label: 'radialbar',
                link: '/',
                parentId: 10
            },
            {
                id: 10.15,
                label: 'range-area',
                link: '/',
                parentId: 10
            },
            {
                id: 10.16,
                label: 'scatter',
                link: '/',
                parentId: 10
            },
            {
                id: 10.17,
                label: 'timeline',
                link: '/',
                parentId: 10
            },
            {
                id: 10.18,
                label: 'treemap',
                link: '/',
                parentId: 10
            },
        ]
    },
    {
        id: 11,
        label: 'icons',
        icon: 'trophy',
        subItems: [
            {
                id: 11.1,
                label: 'remix',
                link: '/',
                parentId: 11
            },
            {
                id: 11.2,
                label: 'lucide',
                link: '/',
                parentId: 11
            }
        ]
    },
    {
        id: 12,
        label: 'maps',
        icon: 'map',
        subItems: [
            {
                id: 12.1,
                label: 'google',
                link: '/',
                parentId: 12
            },

            {
                id: 12.2,
                label: 'leaflet',
                link: '/',
                parentId: 12
            }
        ]
    },
    {
        id: 13,
        label: 'multi-level',
        icon: 'share-2',
        subItems: [
            {
                id: 13.1,
                label: 'level-1.1',
                parentId: 13
            },
            {
                id: 13.2,
                label: 'level-1.2',
                parentId: 13,
                subItems: [
                    {
                        id: 13.3,
                        label: 'level-2.1',
                        parentId: 13.2
                    },
                    {
                        id: 13.4,
                        label: 'level-2.2',
                        parentId: 13.2,
                        subItems: [
                            {
                                id: 13.5,
                                label: 'level-3.1',
                                parentId: 13.4
                            },
                            {
                                id: 13.6,
                                label: 'level-3.2',
                                parentId: 13.4,

                            }
                        ]
                    }
                ]
            }
        ]
    }
]