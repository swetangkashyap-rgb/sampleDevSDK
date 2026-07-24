import '@servicenow/sdk/global'
import { Dashboard } from '@servicenow/sdk/core'
import { pod4Workspace } from './workspace.now'

Dashboard({
    $id: Now.ID['pod4_dashboard'],
    name: 'Pod 4 Dashboard',
    tabs: [
        {
            $id: Now.ID['pod4_overview_tab'],
            name: 'Overview',
            widgets: [
                {
                    $id: Now.ID['pod4_open_incidents_widget'],
                    component: 'single-score',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Incident',
                                sourceType: 'table',
                                tableOrViewName: 'incident',
                                filterQuery: 'active=true^EQ',
                                id: 'data_source_1',
                            },
                        ],
                        headerTitle: 'Open Incidents',
                        metrics: [
                            {
                                dataSource: 'data_source_1',
                                id: 'metric_1',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                    },
                    height: 14,
                    width: 14,
                    position: { x: 0, y: 0 },
                },
                {
                    $id: Now.ID['pod4_incidents_by_priority'],
                    component: 'vertical-bar',
                    componentProps: {
                        dataSources: [
                            {
                                label: 'Incident',
                                sourceType: 'table',
                                tableOrViewName: 'incident',
                                filterQuery: 'active=true^EQ',
                                id: 'data_source_1',
                            },
                        ],
                        headerTitle: 'Incidents by Priority',
                        metrics: [
                            {
                                dataSource: 'data_source_1',
                                id: 'metric_1',
                                aggregateFunction: 'COUNT',
                                axisId: 'primary',
                            },
                        ],
                        groupBy: [
                            {
                                groupBy: [
                                    {
                                        dataSource: 'data_source_1',
                                        groupByField: 'priority',
                                    },
                                ],
                                maxNumberOfGroups: 10,
                                showOthers: false,
                            },
                        ],
                        sortBy: 'value',
                    },
                    height: 14,
                    width: 17,
                    position: { x: 14, y: 0 },
                },
            ],
        },
    ],
    visibilities: [
        {
            $id: Now.ID['pod4_dashboard_visibility'],
            experience: pod4Workspace,
        },
    ],
    permissions: [],
})
