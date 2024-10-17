<template>
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <div>
    <b-container fluid>
      <!-- <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button> -->
      <p class="error_message">This is an error message:  {{ message }}</p>

      <div class="search-container">
        <form action="" >
          <input type="text" placeholder="Search for Store" name="search">
          <button type="submit"><i class="fa fa-search"></i></button>
        </form>
      </div>

      <router-link to="/add-new-store">
        <label class="add-store-button">Add New Store</label>
      </router-link>




      <div class="cards-container">
        <li v-for="store in stores" :key = "store._id">
          <div id="store-card">
            <img id="store-image" :src="`../public/store_images/${store.image}`" alt="Store image"/>
            <!-- {{ product }} -->
            <h3 id="store_name">{{ store.store_name }}</h3>
            <p id="store-description"> {{ store.description }}</p>
            <p id="store-location"> {{ store.location }}</p>
            <!-- <p> {{ product.color }} </p>
            <p> {{ product.size }} </p> -->
            <!-- <p> {{ product.category }} </p> -->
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
