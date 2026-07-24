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
                    pod4_applicability: {
                        table: 'sys_ux_applicability'
                        id: '2afb09f2f4d947698cbf749c156e74f1'
                    }
                    pod4_dashboard: {
                        table: 'par_dashboard'
                        id: '30fdb9e7b8da403b9040a4be52a0238e'
                    }
                    pod4_incidents_all: {
                        table: 'sys_ux_list'
                        id: '1622f971204d448ea11fde78a0f7a007'
                    }
                    pod4_incidents_all_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '9000f688a2ff4b26845a1ad6527fb256'
                    }
                    pod4_incidents_by_priority: {
                        table: 'par_dashboard_widget'
                        id: 'd803282fe77441a081ed6f2d7b787d5f'
                    }
                    pod4_incidents_category: {
                        table: 'sys_ux_list_category'
                        id: '54a69eef0e004b45a42066e54a614b08'
                    }
                    pod4_incidents_open: {
                        table: 'sys_ux_list'
                        id: '579458e061f743b1afba0922672dfe63'
                    }
                    pod4_incidents_open_app: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'd358106903f34bbcad70dd74ee06e9f9'
                    }
                    pod4_list_config: {
                        table: 'sys_ux_list_menu_config'
                        id: 'd1554c5b0839439ab18ba51dfb0cd384'
                    }
                    pod4_open_incidents_widget: {
                        table: 'par_dashboard_widget'
                        id: '3f9d2b3f3fb84839896ce9c1fde70f93'
                    }
                    pod4_overview_tab: {
                        table: 'par_dashboard_tab'
                        id: '5d2a6b458a054d09a30bb6943a7f8b97'
                    }
                    pod4_workspace: {
                        table: 'sys_ux_page_registry'
                        id: '652ccc78075b4ebb8955446cf545080c'
                    }
                    pod4_workspace_acl: {
                        table: 'sys_security_acl'
                        id: '5c7b6616b6e34148ab7293fe99c2adce'
                    }
                    pod4_workspace_sys_ux_app_config_workspace: {
                        table: 'sys_ux_app_config'
                        id: 'd11e6a8d0cef416ab8ce70275eafbb05'
                    }
                    pod4_workspace_sys_ux_app_route_home: {
                        table: 'sys_ux_app_route'
                        id: '4feb3b4a9f68445eb4bccdfa7a926185'
                    }
                    pod4_workspace_sys_ux_app_route_list: {
                        table: 'sys_ux_app_route'
                        id: '8e4ee12826a4483c925cbdba7923d147'
                    }
                    pod4_workspace_sys_ux_app_route_record: {
                        table: 'sys_ux_app_route'
                        id: '2e9cc34fe79b4893928f72e8ecf1a43b'
                    }
                    'pod4_workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'fbd07f0d8e87466aa9528e8e2774a484'
                    }
                    pod4_workspace_sys_ux_macroponent_record: {
                        table: 'sys_ux_macroponent'
                        id: 'a903bb4ea06b425990e6107a7c2fe7f8'
                    }
                    pod4_workspace_sys_ux_page_property_chrome_footer: {
                        table: 'sys_ux_page_property'
                        id: 'f387d9003b7b4b338faa4d36b4b98333'
                    }
                    pod4_workspace_sys_ux_page_property_chrome_header: {
                        table: 'sys_ux_page_property'
                        id: '9ab6e74da36c46c39689b1d85cd9073f'
                    }
                    pod4_workspace_sys_ux_page_property_chrome_tab: {
                        table: 'sys_ux_page_property'
                        id: '0c16d4c0d83946dd96792f3fe306594b'
                    }
                    pod4_workspace_sys_ux_page_property_chrome_toolbar: {
                        table: 'sys_ux_page_property'
                        id: '2a4eb423c6084fb397db0340bad81d3a'
                    }
                    pod4_workspace_sys_ux_page_property_listConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'eed2a62e64fb435db3b9a30e174420ab'
                    }
                    pod4_workspace_sys_ux_page_property_view: {
                        table: 'sys_ux_page_property'
                        id: '0dbb943ac59e4a00aeb3060a77699445'
                    }
                    pod4_workspace_sys_ux_page_property_wbApplicabilityConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'dcee54c016674d17b13b1466bbc8f464'
                    }
                    pod4_workspace_sys_ux_registry_m2m_category_unifiedNav: {
                        table: 'sys_ux_registry_m2m_category'
                        id: '442b8ff850ab470a92e3adc8cb328852'
                    }
                    pod4_workspace_sys_ux_screen_home: {
                        table: 'sys_ux_screen'
                        id: '156d28ffe37f4e2d8944864a227dc296'
                    }
                    pod4_workspace_sys_ux_screen_list: {
                        table: 'sys_ux_screen'
                        id: '73c3180033e24ff7904dece544fa8a79'
                    }
                    pod4_workspace_sys_ux_screen_record: {
                        table: 'sys_ux_screen'
                        id: '44467c3535684dfdadef1e40a307a85b'
                    }
                    'pod4_workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: 'a78a6f3cdf3c4dc9b1f9399cf05bfcf5'
                    }
                    pod4_workspace_sys_ux_screen_type_home: {
                        table: 'sys_ux_screen_type'
                        id: 'f24fd7c02dff48288f964e8a124778ae'
                    }
                    pod4_workspace_sys_ux_screen_type_list: {
                        table: 'sys_ux_screen_type'
                        id: '6bb6207e0e26491c8e8e71f5c367bd40'
                    }
                    pod4_workspace_sys_ux_screen_type_record: {
                        table: 'sys_ux_screen_type'
                        id: 'eb283be5d8464893a44a15b9dd122829'
                    }
                    'pod4_workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: '2ac14a8d9aee4460bcee035e2dd767f1'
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
                        table: 'sys_user_role_contains'
                        id: '458f859eea0b44eebe8e0ed0c526d2c1'
                        key: {
                            role: {
                                id: '8e0bde14607740d49a887f28934a4edc'
                                key: {
                                    name: 'x_snc_sdk_app.user'
                                }
                            }
                            contains: {
                                id: '7df98777a89244a3a9acb62105221f93'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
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
                        table: 'sys_user_role'
                        id: '52703d20bf624954821b3b85307be8a7'
                        key: {
                            name: 'x_snc_sdk_app.admin'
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
                    {
                        table: 'par_dashboard_canvas'
                        id: '5c06e3a03c174b09a62f0241bd34ee79'
                        key: {
                            dashboard: '30fdb9e7b8da403b9040a4be52a0238e'
                            dashboard_tab: '5d2a6b458a054d09a30bb6943a7f8b97'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8e0bde14607740d49a887f28934a4edc'
                        key: {
                            name: 'x_snc_sdk_app.user'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9006e299f9ca4524825713aeaa336ea7'
                        key: {
                            sys_security_acl: '5c7b6616b6e34148ab7293fe99c2adce'
                            sys_user_role: {
                                id: '52703d20bf624954821b3b85307be8a7'
                                key: {
                                    name: 'x_snc_sdk_app.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'd1b18b14b4f845f7a65f8878480bb315'
                        key: {
                            role: {
                                id: '52703d20bf624954821b3b85307be8a7'
                                key: {
                                    name: 'x_snc_sdk_app.admin'
                                }
                            }
                            contains: {
                                id: 'd8265bc100934a689afa604241a8f278'
                                key: {
                                    name: 'canvas_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd9b05a78b41c4ae5afd80daa1d0b0066'
                        key: {
                            sys_security_acl: '5c7b6616b6e34148ab7293fe99c2adce'
                            sys_user_role: {
                                id: '8e0bde14607740d49a887f28934a4edc'
                                key: {
                                    name: 'x_snc_sdk_app.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: 'e40a0bf82e5643beb23ba0052b958b15'
                        key: {
                            dashboard: '30fdb9e7b8da403b9040a4be52a0238e'
                            experience: '652ccc78075b4ebb8955446cf545080c'
                        }
                    },
                ]
            }
        }
    }
}
