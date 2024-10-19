<template>
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">

  <div>
    <b-container fluid>
<!--      <p class="error_message">This is an error message:{{ message }}</p>-->

      <div class="store-page-banner"> <!--styling the banner section-->

        <div class="search-container">
        <form action="" >
          <input type="text" placeholder="Search for Store" name="search">
          <button type="submit"><i class="fa fa-search"></i></button>
        </form>
      </div>
      </div>


      <div class="store-cards-container">

        <li v-for="store in stores" :key = "store._id">
          <div id="store-card">

          <div id="store-photo-card">
              <img id="store-image"
                   :src="`http://localhost:3000/public/store_images/${store.logo_img}`"
                   alt="Store image"/>
          </div>

            <div class="store-name-container">
              <h3 id="store-name">{{ store.store_name }}</h3>
            </div>

              <!--              <svg viewBox="0 0 30 3" xmlns="http://www.w3.org/2000/svg">-->
<!--                  <path id="curvyPath"-->
<!--                        fill="transparent" stroke="red" stroke-width="0.1"-->
<!--                        d="M 0 -8 Q 15 10 30 -8" pathLength="2"/>-->
<!--                <text class="title is-4" font-size="2" dominant-baseline="hanging"-->
<!--                text-anchor="middle">-->
<!--                  <textPath href="#curvyPath" startOffset="1">-->
<!--                    {{ store.store_name }}-->
<!--                  </textPath>-->
<!--                </text>-->
<!--              </svg>-->




          </div>

        </li>
      </div>
    </b-container>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'stores',
  data() {
    return {
      message: 'none',
      store_name: '',
      store_category: '',
      stores: [],
    }
  },
  mounted() {
    this.getStores();
  },
  methods: {
    getStores() {
      Api.get('/stores')
        .then(response => {

          this.stores = response.data;

        })
        .catch(error => {
          this.message = error;
        })
    },
  }
}
</script>

<style src="../css/style.css"></style>
