import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '6621b3d0fc8f4c97add2a67098832458'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '7abe0ffa7dc441068ad994857e9d7521'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '71c06726ee4e48a398c57349c8eec5a9'
                    }
                    esc_home_content_container: {
                        table: 'sp_container'
                        id: '7af16f841de24f87b602b02efe7948db'
                    }
                    esc_home_content_row: {
                        table: 'sp_row'
                        id: '13e9ac15e8be4ee9985d25083a0b8907'
                    }
                    esc_home_hero_container: {
                        table: 'sp_container'
                        id: 'd006c3fb13cc40bab9e95039529e230e'
                    }
                    esc_home_hero_row: {
                        table: 'sp_row'
                        id: 'bf92e4667d144433882d33f0ae878d47'
                    }
                    esc_home_kb: {
                        table: 'sp_instance'
                        id: '290b8119662948d4bbcca2c6ea955af1'
                    }
                    esc_home_kb_col: {
                        table: 'sp_column'
                        id: 'd58d79533c76463698381cbbe8c3ffef'
                    }
                    esc_home_requests: {
                        table: 'sp_instance'
                        id: '489f6de76f4840539724f61ed697a712'
                    }
                    esc_home_requests_col: {
                        table: 'sp_column'
                        id: 'e51beb6260f344319795d53868d3d067'
                    }
                    esc_home_search: {
                        table: 'sp_instance'
                        id: 'c1a9874a8f704342ab3fbce7051c90b9'
                    }
                    esc_home_search_col: {
                        table: 'sp_column'
                        id: 'f4829d8e474c46fa83ed1c70dc8f254f'
                    }
                    esc_main_menu: {
                        table: 'sp_instance_menu'
                        id: '90fef2d401f1453a969fb1ff535e4c35'
                    }
                    esc_nav_approvals: {
                        table: 'sp_rectangle_menu_item'
                        id: '8af0a5dff91e43cfad079f0aa449607e'
                    }
                    esc_nav_home: {
                        table: 'sp_rectangle_menu_item'
                        id: '68b198bd4a874b64986418b63833d35d'
                    }
                    esc_nav_knowledge: {
                        table: 'sp_rectangle_menu_item'
                        id: '805cc3321bf2439198d4be820fbe293b'
                    }
                    esc_nav_requests: {
                        table: 'sp_rectangle_menu_item'
                        id: '158f9a5c261942baaa1056c8b3d79af5'
                    }
                    esc_nav_services: {
                        table: 'sp_rectangle_menu_item'
                        id: '65bc35a090174e3498dd193a1391d786'
                    }
                    esc_portal: {
                        table: 'sp_portal'
                        id: '34a53a8eb43c4e1fa598ab1d9600ff48'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd40ce2646b3a4f06b01cdf3a18d29260'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '8a5d14017d9349a982d6dc08b293cc0b'
                    }
                }
                composite: [
                    {
                        table: 'm2m_sp_portal_catalog'
                        id: '1fb2353f79c14c60a841671932ea8afc'
                        key: {
                            sp_portal: '34a53a8eb43c4e1fa598ab1d9600ff48'
                            sc_catalog: '742ce428d7211100f2d224837e61036d'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '2e220f9fc24d4d419f9cb79b7f21795c'
                        key: {
                            id: 'x_snc_sdk_app-esc-home'
                        }
                    },
                    {
                        table: 'm2m_sp_portal_catalog'
                        id: '5198e495b9b14cd6b9bf254f1a05eeaa'
                        key: {
                            sp_portal: '34a53a8eb43c4e1fa598ab1d9600ff48'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'm2m_sp_portal_knowledge_base'
                        id: '52b715438f8443c29df78762160c412e'
                        key: {
                            sp_portal: '34a53a8eb43c4e1fa598ab1d9600ff48'
                            kb_knowledge_base: 'a7e8a78bff0221009b20ffffffffff17'
                        }
                    },
                    {
                        table: 'm2m_sp_portal_knowledge_base'
                        id: '55930c35bc67400abc1318586cce2c5e'
                        key: {
                            sp_portal: '34a53a8eb43c4e1fa598ab1d9600ff48'
                            kb_knowledge_base: 'dfc19531bf2021003f07e2c1ac0739ab'
                        }
                    },
                ]
            }
        }
    }
}
