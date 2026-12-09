import AboutPage from '@/pages/AboutPage.vue'
import FilterPage from '@/pages/FilterPage.vue'
import GogglesPage from '@/pages/guides/GogglesPage.vue'
import GuidesPage from '@/pages/GuidesPage.vue'
import HomePage from '@/pages/HomePage.vue'
import ItemPage from '@/pages/ItemPage.vue'
import NotFound from '@/pages/NotFound.vue'
import SearchPage from '@/pages/SearchPage.vue'
import SupportTablePage from '@/pages/SupportTablePage.vue'
import WindexPage from '@/pages/WindexPage.vue'
import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/about', component: AboutPage },
    { path: '/index', component: WindexPage },
    { path: '/support', component: SupportTablePage },
    { path: '/guides', component: GuidesPage },
    { path: '/guides/sentient-targeting-goggles', component: GogglesPage },
    { path: '/search/:searchOption', component: SearchPage },
    { path: '/filter/:filterOption', component: FilterPage },
    { path: '/item/:itemId', component: ItemPage },
    { path: '/item/:itemId/:patch', component: ItemPage },
    { path: '/:catchAll(.*)*', component: NotFound },
  ],
})

export default router
