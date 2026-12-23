<template>
    <div class="home">
        <!-- Логотип-хаб NitrosData (ссылка на корпоративный сайт) -->
        <a
            class="home-brand"
            href="https://nitrosdata.ru/"
            target="_blank"
            rel="noopener noreferrer"
        >
            <img class="home-brand-img" :src="brandLogo" alt="NitrosData">
        </a>

        <h1 class="home-title">
            <template v-if="lang === 'en'">NitrosData database products</template>
            <template v-else>Инструменты для работы с данными компании NitrosData</template>
        </h1>

        <p class="home-subtitle">
            <template v-if="lang === 'en'">NitrosBase products for relational and graph data</template>
            <template v-else>Продукты NitrosBase для реляционных и графовых данных</template>
        </p>

        <div class="home-cards">
            <!-- NitrosBase SQL -->
            <a
                class="home-card"
                :href="sqlHref"
                rel="noopener noreferrer"
                target="_blank"
            >
                <!-- <span class="home-card-logo">
                    <img :src="sqlLogo" alt="NitrosBase SQL">
                </span> -->
                <h2 class="home-card-title">NitrosBase SQL</h2>
                <p v-if="lang === 'en'" class="home-card-desc">
                    High-performance relational database for modern IT solutions: high performance,
                    reliability, scalability, distributed data processing, stored procedures,
                    transaction support and many other advantages.
                </p>
                <p v-else class="home-card-desc">
                    Высокопроизводительная реляционная СУБД, обладающая всеми качествами современных
                    IT решений: высокая производительность, надежность, распределенная обработка,
                    поддержка транзакций, масштабируемость и множество других достоинств.
                </p>
                <span class="home-card-cta">
                    <template v-if="lang === 'en'">Learn more →</template>
                    <template v-else>Подробнее →</template>
                </span>
            </a>

            <!-- NitrosBase Multimodel -->
            <a
                class="home-card"
                :href="mmHref"
                target="_blank"
                rel="noopener noreferrer"
            >
                <!-- <span class="home-card-logo">
                    <img :src="mmLogo" alt="NitrosBase Multimodel">
                </span> -->
                <h2 class="home-card-title">NitrosBase</h2>
                <p v-if="lang === 'en'" class="home-card-desc">
                    High-performance universal database for processing relational, graph and document
                    data. Obtains high performance on all supported data models; provides scalability
                    and reliability.
                </p>
                <p v-else class="home-card-desc">
                    Высокопроизводительная универсальная СУБД для работы с реляционной и графовой
                    моделями данных. Обладает высокой производительностью на всех
                    поддерживаемых моделях; обеспечивает масштабируемость, надежность.
                </p>
                <span class="home-card-cta">
                    <template v-if="lang === 'en'">Learn more →</template>
                    <template v-else>Подробнее →</template>
                </span>
            </a>
        </div>
    </div>
</template>

<script>
import "./HomeView.scss";
import { mapState } from "vuex";
// Логотипы импортируем в скрипте: в этом проекте статический src в <img>
// не преобразуется vue-loader'ом и отдаёт 404
import brandLogo from "../assets/NitrosData.png";
import sqlLogo from "../assets/block1.svg";
import mmLogo from "../assets/block2.svg";

export default {
    name: "HomeView",
    data() {
        return {
            brandLogo,
            sqlLogo,
            mmLogo,
        };
    },
    computed: {
        ...mapState(["lang"]),
        // Адреса страниц для открытия в новых вкладках.
        // resolve учитывает режим истории (сейчас hash → "#/sql", "#/mm")
        sqlHref() {
            return this.$router.resolve("/sql").href;
        },
        mmHref() {
            return this.$router.resolve("/mm").href;
        },
    },
};
</script>
