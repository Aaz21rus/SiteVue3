<template>
    <v-row dense justify="center">
      <v-col id="content-wrapper"
      cols="8"      
      >
        <div class="main-container">          
          <a class="center" href="https://nitrosbase.ru/" target="_blank" rel="noopener noreferrer">
            <img                        
              :src="getPic()"
              class="centerImg"
              >          
          </a>
        </div>
      </v-col>
    </v-row>
</template>

<script>
import "./HomeView.scss";
import { mapGetters, mapMutations, mapState } from "vuex";

export default {
  name: "HomeView",
  computed: {
    ...mapGetters(['CURENT_LANG']),
    ...mapState(['lang']),
  },
  data() {
    return {
    }
  },
  methods: {
    ...mapMutations(['SET_PAGE','setPage']),
    getPic() {
      return require('../assets/center.svg')
    },  
    changePage(page) {
      this.$store.commit('SET_PAGE',page)
    }
  }
} 
</script>
