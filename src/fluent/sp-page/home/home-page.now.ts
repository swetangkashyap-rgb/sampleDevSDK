import '@servicenow/sdk/global'
import { SPPage } from '@servicenow/sdk/core'

export const escHomePage = SPPage({
    pageId: 'x_snc_sdk_app-esc-home',
    title: 'Home',
    public: true,
    shortDescription: 'Employee Service Center home page',
    containers: [
        {
            $id: Now.ID['esc_home_hero_container'],
            name: 'Hero',
            width: 'container-fluid',
            order: 1,
            rows: [
                {
                    $id: Now.ID['esc_home_hero_row'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['esc_home_search_col'],
                            size: 12,
                            instances: [
                                {
                                    $id: Now.ID['esc_home_search'],
                                    widget: '200fbd96cb20020000f8d856634c9ca1',
                                    order: 1,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
        {
            $id: Now.ID['esc_home_content_container'],
            name: 'Content',
            width: 'container',
            order: 2,
            rows: [
                {
                    $id: Now.ID['esc_home_content_row'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['esc_home_requests_col'],
                            size: 6,
                            instances: [
                                {
                                    $id: Now.ID['esc_home_requests'],
                                    widget: 'f1672671d7301200a9addd173e24d47d',
                                    order: 1,
                                    title: 'My Requests',
                                },
                            ],
                        },
                        {
                            $id: Now.ID['esc_home_kb_col'],
                            size: 6,
                            instances: [
                                {
                                    $id: Now.ID['esc_home_kb'],
                                    widget: '122ac7f0d7101200a9addd173e24d411',
                                    order: 1,
                                    title: 'Knowledge',
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ],
})
