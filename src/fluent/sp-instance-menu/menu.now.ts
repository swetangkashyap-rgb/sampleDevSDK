import '@servicenow/sdk/global'
import { SPMenu } from '@servicenow/sdk/core'
import { escHomePage } from '../sp-page/home/home-page.now'

export const escMainMenu = SPMenu({
    $id: Now.ID['esc_main_menu'],
    title: 'Employee Service Center Menu',
    widget: '5ef595c1cb12020000f8d856634c9c6e',
    items: [
        {
            $id: Now.ID['esc_nav_home'],
            type: 'page',
            label: 'Home',
            page: escHomePage,
            glyph: 'home',
            order: 100,
        },
        {
            $id: Now.ID['esc_nav_services'],
            type: 'sc',
            label: 'Services',
            glyph: 'briefcase',
            order: 200,
        },
        {
            $id: Now.ID['esc_nav_knowledge'],
            type: 'kb',
            label: 'Knowledge',
            glyph: 'book',
            order: 300,
        },
        {
            $id: Now.ID['esc_nav_requests'],
            type: 'page',
            label: 'My Requests',
            page: '31ed6a51d7130200a9ad1e173e24d479',
            glyph: 'list-alt',
            order: 400,
        },
        {
            $id: Now.ID['esc_nav_approvals'],
            type: 'page',
            label: 'Approvals',
            page: 'd3485112cb13310000f8d856634c9c3e',
            glyph: 'check-square-o',
            order: 500,
        },
    ],
})
