<template>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <div>
    <b-container fluid>
      <!-- <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button> -->
      <p class="error_message">This is an error message:  {{ message }}</p>

        <div class="search-container">
            <form action="" >
            <input type="text" placeholder="Search.." name="search">
            <button type="submit"><i class="fa fa-search"></i></button>
            </form>
        </div>

      <div class="product-filter">
        
        <select name="category-selection" id="selection" form="category-form" placeholder="Select category">
            <option value="">Choose a category</option>
            <option value="volvo">Clothes</option>
            <option value="saab">Electronics</option>
            <option value="opel">Homemade</option>
            <option value="audi">Jewelry</option>
        </select>

        <select name="price-selection" id="selection" form="price-form" placeholder="Sort after price">
            <option value="">Sort after price</option>
            <option value="volvo">Lowest to highest</option>
            <option value="saab">Highest to lowest</option>
            <option value="opel">Sales</option>
        </select>

        <select name="alphabetical-selection" id="selection" form="alphabetical-form" placeholder="Sort by name">
            <option value="">Sort by name</option>
            <option value="volvo">A - Z</option>
            <option value="saab">Z - A</option>
        </select>

    <br>
        <button class="submit-button">Apply Filter</button>
      </div>
      <div class="cards-container">
        <li v-for="product in products" :key = "product._id">
            <div id="product-card">
                <router-link :to="`/singleProduct/${product._id}`"><img id="product-image" :src="`../public/product_images/${product.image}`" alt="Product image"/></router-link>
                <!-- {{ product }} -->
                <h3 id="product-name">{{ product.name }}</h3>
                <p id="product-price"> {{ calcDiscountedPrice(product) }} SEK</p>
                <p id="product-discount"> {{ product.price }} SEK</p>
                <!-- <p> {{ product.color }} </p>
                <p> {{ product.size }} </p> -->
                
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
  name: 'products',
  data() {
    return {
        message: 'none',
        products: [],
        
    }
    },
    mounted() {
            this.getProducts();
    },
    methods: {
        getProducts() {
            Api.get('/products')
                .then(response => {
                    
                    this.products = response.data;

                })
                .catch(error => {
                    this.message = error;
        })
      },
      calcDiscountedPrice(product) {
        var discountedPrice = product.price - ((product.discount / 100) * product.price);
        return discountedPrice.toFixed(2);
    }
  }
}
</script>

<style src="../css/style.css"></style>
