<template>
  <v-row class="d-flex justify-center bg-dblue">
    <v-col cols="12" md="10" class="py-16 px-4">
      <h1 v-if="lang == 'ru'" class="text-white text-h4 mb-10">Партнеры</h1>
      <h1 v-if="lang == 'en'" class="text-white text-h4 mb-10">Partners</h1>
      <div
        v-for="(group, index) in partnerGroups"
        :key="group.title.ru"
        :class="{ 'mb-10': index < partnerGroups.length - 1 }"
      >
        <h2 class="text-white text-h5 font-weight-medium mb-6">
          {{ group.title[lang] }}
        </h2>
        <v-row>
          <v-col
            v-for="partner in group.items"
            :key="partner.name"
            cols="6"
            sm="4"
            md="3"
          >
            <v-card
              :class="{ backY: partner.name === 'Yandex' }"
              class="partner-card d-flex flex-column align-center justify-center pa-4"
              height="180"
              elevation="0"
              :href="partner.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <v-img
                v-if="partner.logo"
                :src="partner.logo"
                :alt="partner.name"
                width="100%"
                height="72"
                contain
              ></v-img>
              <span v-else class="text-h6 font-weight-bold text-grey-darken-4">
                {{ partner.name }}
              </span>
              <!-- <span class="partner-card__name text-caption text-center mt-3">
                {{ partner.name }}
              </span> -->
            </v-card>
          </v-col>
        </v-row>
      </div>
    </v-col>
  </v-row>
</template>

<script>
import "./index.scss";
import { mapState } from "vuex";

import axoftLogo from "@/assets/partners/axoft.png";
import ocsLogo from "@/assets/partners/ocs.svg";
import softlineLogo from "@/assets/partners/softline.svg";
import yandexLogo from "@/assets/partners/yandex.svg";
import aaiLogo from "@/assets/partners/aai.png";
import russoftLogo from "@/assets/partners/russoft.svg";
import imoscowLogo from "@/assets/partners/imoscow.svg";
import basealtLogo from "@/assets/partners/basealt.png";
import redsoftLogo from "@/assets/partners/redsoft.svg";
import rosaLogo from "@/assets/partners/rosa.svg";
import astraLogo from "@/assets/partners/astra.svg";

export default {
  name: "Partners",
  computed: {
    ...mapState(["lang"]),
  },
  data() {
    return {
      partnerGroups: [
        {
          title: {
            ru: "Дистрибьюторы",
            en: "Distributors",
          },
          items: [
            {
              name: "Axoft",
              logo: axoftLogo,
              url: "https://axoftglobal.ru/",
            },
            {
              name: "OCS",
              logo: ocsLogo,
              url: "https://www.ocs.ru/",
            },
            {
              name: "Softline",
              logo: softlineLogo,
              url: "https://softline.ru/",
            },
          ],
        },
        {
          title: {
            ru: "Технологические партнеры",
            en: "Technology partners",
          },
          items: [
            {
              name: "Yandex",
              logo: yandexLogo,
              url: "https://habr.com/ru/companies/yandex_cloud_and_infra/articles/1068692/",
            },          
            {
              name: "Ассоциация компаний по развитию ИИ",
              logo: aaiLogo,
              url: "https://a-ai.ru/",
            },
            {
              name: "Ассоциация РУССОФТ",
              logo: russoftLogo,
              url: "https://russoft.org/",
            },
            {
              name: "Московский инновационный кластер",
              logo: imoscowLogo,
              url: "https://i.moscow/",
            },
            {
              name: "Базальт СПО",
              logo: basealtLogo,
              url: "https://basealt.ru/",
            },
            {
              name: "РедСофт",
              logo: redsoftLogo,
              url: "https://redsoft.ru/",
            },
            {
              name: "РОСА",
              logo: rosaLogo,
              url: "https://rosa.ru/",
            },
            {
              name: "РусБИТех-Астра",
              logo: astraLogo,
              url: "https://astralinux.ru/",
            },
          ],
        },
      ],
    };
  },
};
</script>
