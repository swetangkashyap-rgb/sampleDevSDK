import '@servicenow/sdk/global'
import { Acl, Workspace } from '@servicenow/sdk/core'
import { pod4ListConfig } from './list-menu.now'

export const pod4Workspace = Workspace({
    $id: Now.ID['pod4_workspace'],
    title: 'Pod 4',
    path: 'pod-4',
    landingPath: 'home',
    tables: ['incident'],
    listConfig: pod4ListConfig,
})

Acl({
    $id: Now.ID['pod4_workspace_acl'],
    localOrExisting: 'Existing',
    type: 'ux_route',
    operation: 'read',
    roles: ['x_snc_sdk_app.user', 'x_snc_sdk_app.admin', 'admin', 'itil', 'canvas_user'],
    name: 'pod-4.*',
})
