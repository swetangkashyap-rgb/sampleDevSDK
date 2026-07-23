import '@servicenow/sdk/global'
import { ServicePortal } from '@servicenow/sdk/core'
import { escHomePage } from '../sp-page/home/home-page.now'
import { escMainMenu } from '../sp-instance-menu/menu.now'

export const employeeServiceCenter = ServicePortal({
    $id: Now.ID['esc_portal'],
    title: 'Employee Service Center',
    urlSuffix: 'emp_sdk',
    theme: 'ee2e485f9c0b5250f877097911a1a148',
    mainMenu: escMainMenu,
    homePage: escHomePage,
    loginPage: '6995a144cb11120000f8d856634c9c25',
    notFoundPage: '3c2c9063cb11020000f8d856634c9c1f',
    catalogHomePage: '53261e3487100300e0ef0cf888cb0b7c',
    knowledgeHomePage: 'db9fcab847101200ba13a5554ee490cf',
    enableFavorites: true,
    catalogs: [
        { catalog: 'e0d08b13c3330100c8b837659bba8fb4', order: 100, active: true },
        { catalog: '742ce428d7211100f2d224837e61036d', order: 200, active: true },
    ],
    knowledgeBases: [
        { knowledgeBase: 'a7e8a78bff0221009b20ffffffffff17', order: 100, active: true },
        { knowledgeBase: 'dfc19531bf2021003f07e2c1ac0739ab', order: 200, active: true },
    ],
})
