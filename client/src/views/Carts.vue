<template>

<div class="Cart"></div>
    <!-- <p class="cart-text">This is my text.</p> -->
    <!-- <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button> -->
      <p class="error_message">  {{ message }}</p>


<div class="cart-card-container">
    <div v-for="product in products" :key="product._id" class="cart-card"> 
        <div class="cart-picture-card">
            <img :src="`../public/product_images/${product.image}`" alt="Product Image" />
        </div>
        <div class="cart-text-card">
            <p id="product-name"> {{ product.name }} </p>
            <p id="product-price"> {{ product.price }} SEK</p>
            <!-- <p id="product-description"> {{ product.description }}</p> -->
        </div>
        <div class="cart-counter"> 
            <div class="cart-upper-part">
                <button class="minus-button">-</button>
                <div class="counter-square">2</div>
                <button class="plus-button">+</button>
            </div>
            <div class="cart-lower-part">
                <p class="number-of-items">items:</p>
                <p class="total_sum">Total:</p>
            </div>
        </div>
    </div>
</div>











</template>

<script>
import { Api } from '@/Api'

export default {
    name: "Carts",
    data() {
    return {
        message: 'none',
        products: 'no products found',
        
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
    }
  }
};




</script>

<style>


</style>