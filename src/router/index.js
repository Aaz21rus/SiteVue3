import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Layout from "../views/layout.vue";
import PrivacyPolicy from "../views/PrivacyPolicy/PrivacyPolicy.vue";
import Sql from "../views/Sql/sql.vue";
import Mm from "../views/Mm/mm.vue";
import Rdf from "../views/Rdf/Rdf.vue";
import Im from "../views/Im/im.vue";
import Agree from "../views/PrivacyPolicy/Agree.vue"
import Cookie from "../views/PrivacyPolicy/Cookie.vue"
import Partners from "../components/Partners/index.vue";
import Price from "../components/Price/index.vue";
import store from "../store";

const routes = [
  {
    // Старые ссылки на /price продолжают работать
    path: '/price',
    redirect: { name: 'PriceSql' }
  },
  {
    path: '/',
    name: 'layout',
    redirect: { path: "/start" },
    component: Layout,
    children: [
      {
        path: '/start',
        component: HomeView
      },
      {
        path: '/sql',
        component: Sql,
        meta: { product: 'sql' }
      },
      {
        path: '/mm',
        component: Mm,
        meta: { product: 'mm' }
      },
      // {
      //   path: '/rdf',
      //   component: Rdf,
      //   meta: { product: 'rdf' }
      // },
      // {
      //   path: '/im',
      //   component: Im,
      //   meta: { product: 'im' }
      // },
      {
        name: 'Partners',
        path: '/partners',
        component: Partners
      },
      {
        name: 'PriceSql',
        path: '/price/sql',
        component: Price,
        props: { product: 'sql' },
        meta: { product: 'sql' }
      },
      {
        name: 'PriceMm',
        path: '/price/mm',
        component: Price,
        props: { product: 'mm' },
        meta: { product: 'mm' }
      },
    ]
  },
  {
    path: '/privacyPolicy',
    name: 'PrivacyPolicy',
    component: PrivacyPolicy
  },
  {
    path: '/Agree',
    name: 'Agree',
    component: Agree
  },
  {
    path: '/Cookie',
    name: 'Cookie',
    component: Cookie
  },  
]

const router = createRouter({
  routes,
  // Явная база: без аргумента vue-router берёт текущий pathname
  // как базу (base = location.pathname + location.search), и любой
  // случайный сегмент в адресе (например, "/+") навсегда остаётся
  // в префиксе всех ссылок.
  history: createWebHashHistory(process.env.BASE_URL)
})

// Держим page в сторе в соответствии с текущим маршрутом:
// от него зависят логотип и пункты меню в шапке (GET_PAGE)
router.afterEach((to) => {
  const product = to.meta.product ?? 'start'
  if (store.state.page !== product) store.commit('SET_PAGE', product)
})

export default router
