import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Layout from "../views/layout.vue";
import PrivacyPolicy from "../views/PrivacyPolicy/PrivacyPolicy.vue";
import Sql from "../views/Sql/sql.vue";
import Mm from "../views/Mm/mm.vue";
import Rdf from "../views/Rdf/Rdf.vue";
import Im from "../views/Im/im.vue";
import Docs from "../views/Docs/index.vue";

const routes = [
  {
    path: '/',
    name: 'layout',
    redirect: { path: "/sql" },
    component: Layout,
    children: [
      {
        path: '/start',
        component: HomeView
      },
      {
        path: '/sql',
        component: Sql
      },
      {
        path: '/mm',
        component: Mm
      },
      {
        path: '/rdf',
        component: Rdf
      },
      {
        path: '/im',
        component: Im
      },
      {
        path: '/docs',
        component: Docs
      },
    ]
  },
  {
    path: '/privacyPolicy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicy
  },
  
]

const router = createRouter({
  routes,
  history: createWebHashHistory()
})

export default router
