<template>
    <!-- Общая страница «Документация и цены» для продуктов SQL и MM.
         Продукт приходит из маршрута (/price/sql, /price/mm), данные — из products.js -->
    <div class="main-page" id="main-page">
        <!-- Блок документации (серая полоса на всю ширину, как блоки bg-lgrey на странице SQL) -->
        <section class="docs-section">
            <div class="container">
                <h2 class="section-title">{{ cfg.title }}</h2>
                <div class="docs-grid">
                    <div v-for="doc in cfg.docs" :key="doc.label" class="doc-card">
                        <a :href="doc.href" target="_blank" rel="noopener noreferrer">{{ doc.icon }} {{ doc.label }}</a>
                    </div>
                    <div class="doc-card">
                        <a href="#" @click.prevent="goToSpecs">{{ cfg.specs.icon }} {{ cfg.specs.label }}</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Основной контент -->
        <div class="container">
            <!-- Заголовок -->
            <div style="margin: 2rem 0 1rem;">
                <h1 class="section-title" style="margin-bottom: 0.5rem;">{{ cfg.heading }}</h1>
                <p style="text-align: center; color: #6b6b7b;">{{ cfg.lead }}</p>
            </div>

            <!-- Карточки с ценами -->
            <div class="pricing-grid">
                <div
                    v-for="plan in cfg.plans"
                    :key="plan.name"
                    class="pricing-card"
                    :class="{ popular: plan.popular }"
                >
                    <div class="pricing-header">
                        <div class="pricing-name">{{ plan.name }}</div>
                        <div class="pricing-price">{{ plan.price }}</div>
                        <div class="pricing-period">{{ plan.period }}</div>
                    </div>
                    <span v-if="plan.badge" class="badge" style="margin: 0 auto; display: table;">{{ plan.badge }}</span>
                    <ul class="pricing-features">
                        <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
                    </ul>
                </div>
            </div>

            <!-- Блок с информацией -->
            <div v-if="cfg.info" class="info-box">
                <h3>{{ cfg.info.title }}</h3>
                <div class="info-grid">
                    <div v-for="item in cfg.info.items" :key="item.title" class="info-item">
                        <strong>{{ item.title }}</strong>
                        <p>
                            <template v-for="(part, i) in item.text" :key="i">
                                <span v-if="part.highlight" class="highlight">{{ part.t }}</span>
                                <template v-else>{{ part.t }}</template>
                            </template>
                        </p>
                    </div>
                </div>
                <div v-if="cfg.info.note" class="legal-note" style="margin-top: 1.5rem;">
                    <strong>Важно:</strong> {{ cfg.info.note }}
                </div>
            </div>

            <!-- Информация о регистре ПО -->
            <div v-if="cfg.registry" class="registry-box">
                <div class="registry-badge">{{ cfg.registry.badge }}</div>
                <div class="registry-text">{{ cfg.registry.text }}</div>
            </div>
        </div>
    </div>
</template>

<script>
import "./index.scss";
import { products } from "./products";

export default {
    name: "PricePage",
    props: {
        // Продукт задаётся маршрутом: /price/sql → 'sql', /price/mm → 'mm'
        product: {
            type: String,
            default: "sql",
        },
    },
    computed: {
        cfg() {
            return products[this.product] || products.sql;
        },
    },
    methods: {
        // «Технические характеристики» ведут на страницу соответствующего продукта
        goToSpecs() {
            window.scrollTo(0, 0);
            this.$router.push(this.cfg.specsRoute);
        },
    },
};
</script>
