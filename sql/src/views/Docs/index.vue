<template>
    <p>Docs</p>
</template>

<script>
import { mapMutations, mapState } from "vuex";
import "./index.scss";
export default {
    name: 'docs',
    computed: {
        ...mapState(['lang','page']),
    },
    data() {
        return {

        }
    },
    methods: {
    ...mapMutations(['SET_PAGE']),
    changePage(page) {
      this.$store.commit('SET_PAGE',page)
    }
  }
}
</script>
<style>

</style>