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
                    package_json: {
                        table: 'sys_module'
                        id: 'd40ce2646b3a4f06b01cdf3a18d29260'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '8a5d14017d9349a982d6dc08b293cc0b'
                    }
                }
            }
        }
    }
}
