<template>
  <footer class="d-flex flex-sm-column pt-5" >
    <v-row>
      <!-- <v-col cols="8" class="d-flex  flex-sm-column">
        <div class="d-flex">
          <v-col cols="4">           
            <a 
              href="https://nitrosdata.ru/" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="d-flex justify-center"               
            >
              <v-img
                width="200"
                height="50"           
                src="../../assets/NitrosData.png"
              ></v-img>
            </a>
            <div class="text-body-2 d-flex iconTxt justify-space-between"> 
              <span>+7(495)101-43-24</span>
              <span>ИНН 7729660520</span>
              <span>ОРГН 1107746578257</span>
            </div>
          </v-col>
          <v-col cols="4" class="d-flex justify-center align-end">
            <a href="https://nitrosdata.com/" target="_blank"> 
              <p class="text-body-2 acolor">© 2017-2026 ООО «НИТРОСДЭЙТА РУС»</p>
            </a>
          </v-col>
          <v-col cols="4" class="d-flex justify-end">
            <div class="d-flex flex-column align-center">
              <a 
                href="https://sk.ru/" 
                target="_blank" 
                rel="noopener noreferrer"       
              >
                <v-img
                  v-if="lang=='en'"
                  width="60"
                  height="50"           
                  src="../../assets/Sk__Resident.png"
                ></v-img>
                <v-img
                  v-if="lang=='ru'"
                  width="60"
                  height="50"           
                  src="../../assets/Sk__Resident_ru.png"
                ></v-img>
              </a>
              <div class="d-flex flex-column">               
                <a href="mailto:upport@nitrosbase.ru" class="text-body-2 text-center acolor ">
                  support@nitrosbase.ru
                </a>
                
              </div>
  
            </div>
          </v-col>
        </div>
        <div class="polocyName">
          <a class="personal" href="#" @click.prevent="$router.push('/privacyPolicy')">Политика обработки персональных данных</a>
          <a class="personal" href="#" @click.prevent="$router.push('/Agree')">Согласие на обработку персональных данных</a>
          <a class="personal" href="#" @click.prevent="$router.push('/Cookie')">Политика обработки cookies</a>
        </div>
      </v-col> -->
      <v-col class="d-flex flex-column align-center text-center">
        <p class="mb-2">© 2026 ООО «НИТРОСДЭЙТА РУС». Все права защищены. 
          <a href="mailto:upport@nitrosbase.ru" class="text-center acolor ">
            support@nitrosbase.ru
          </a>
        </p>
        <p class="mb-2 d-flex justify-center flex-wrap ga-6"> 
          <span>+7(495)101-43-24</span>
          <span>ИНН 7729660520</span>
          <span>ОРГН 1107746578257</span>
        </p>
        <div class="mb-2 d-flex justify-center flex-wrap"> 
          <a 
            href="https://sk.ru/" 
            target="_blank" 
            rel="noopener noreferrer"       
          >
            <v-img
              v-if="lang=='en'"
              width="60"
              height="50"           
              src="../../assets/Sk__Resident.png"
            ></v-img>
            <v-img
              v-if="lang=='ru'"
              width="60"
              height="50"           
              src="../../assets/Sk__Resident_ru.png"
            ></v-img>
          </a>   
        </div>
        <p class="polocyName d-flex flex-column align-center text-center">
          <a class="personal" href="#" @click.prevent="$router.push('/privacyPolicy')">Политика обработки персональных данных</a>
          <a class="personal" href="#" @click.prevent="$router.push('/Agree')">Согласие на обработку персональных данных</a>
          <a class="personal" href="#" @click.prevent="$router.push('/Cookie')">Политика обработки cookies</a>
        </p>
      </v-col>
    </v-row>   
    <CoockieBar />
  </footer>
</template>

<script>
import "./FooterComp.scss";
import CoockieBar from "../Coockie/CoockieBar.vue"
import { mapGetters, mapActions, mapState } from "vuex";

export default {
  name: "FooterComp",
  components: {
    CoockieBar
  },
  computed: {
    ...mapGetters(['CURENT_LANG']),
    ...mapState(['lang']),
  },
}
</script>

<style scoped>
footer {
  font-size: 16px;
}
.iconTxt {
  font-size: 16px;
  gap: 8px 24px;
}
.acolor {
  color: black;
}
.personal {
  font-size: 16px;
  color: black;
}
.polocyName {
  display: flex;
  /* flex-direction: column; */
  /* align-items: end; */
  justify-content: space-between;
}
</style>