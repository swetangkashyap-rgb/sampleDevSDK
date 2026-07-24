import '@servicenow/sdk/global'
import { Applicability, Role, UxListMenuConfig } from '@servicenow/sdk/core'

const pod4UserRole = Role({
    $id: Now.ID['pod4_user_role'],
    name: 'x_snc_sdk_app.user',
    containsRoles: ['canvas_user'],
})

const pod4AdminRole = Role({
    $id: Now.ID['pod4_admin_role'],
    name: 'x_snc_sdk_app.admin',
    containsRoles: ['canvas_admin'],
})

export const pod4Applicability = Applicability({
    $id: Now.ID['pod4_applicability'],
    name: 'Pod 4 Workspace Users',
    roles: [pod4UserRole, pod4AdminRole],
})

export const pod4ListConfig = UxListMenuConfig({
    $id: Now.ID['pod4_list_config'],
    name: 'Pod 4 List Configuration',
    description: 'Incident lists for Pod 4 workspace',
    categories: [
        {
            $id: Now.ID['pod4_incidents_category'],
            title: 'Incidents',
            order: 10,
            lists: [
                {
                    $id: Now.ID['pod4_incidents_open'],
                    title: 'Open Incidents',
                    order: 10,
                    condition: 'active=true^EQ',
                    table: 'incident',
                    columns: 'number,short_description,priority,state,assigned_to',
                    applicabilities: [
                        {
                            $id: Now.ID['pod4_incidents_open_app'],
                            applicability: pod4Applicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['pod4_incidents_all'],
                    title: 'All Incidents',
                    order: 20,
                    condition: '',
                    table: 'incident',
                    columns: 'number,short_description,priority,state,assigned_to,category',
                    applicabilities: [
                        {
                            $id: Now.ID['pod4_incidents_all_app'],
                            applicability: pod4Applicability,
                        },
                    ],
                },
            ],
        },
    ],
})
