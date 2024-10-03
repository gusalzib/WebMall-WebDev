<template>

    <div class="Cart"></div>
        <p class="cart-text">This is my text.</p>
        <b-button class="btn_message" variant="primary" v-on:click="getCartById()">Get products</b-button>
          <p class="col-xl-9">This is an error message:  {{ message }}</p>
    
    
    <div v-if="cart && cart.products" class="cart-card-container">
        <div v-for="product in cart.products" :key="product.product_id._id" class="cart-card"> 
            <div class="cart-picture-card">
                <img :src="`/product_images/${product.product_id.image}`" alt="Product Image" />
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
            cart: null,
            message: 'none',
            
        }
    },
    
    mounted() {
                this.getCartById();
        },
    methods: {
        
        getCartById() {
            //console.log("Session after login:! cart", req.session);
            console.log("I GOT HERE")
            console.log (Api)
                Api.get("/carts/getCart",{withCredentials:true})
                    .then(response => {
                        
                        this.cart = response.data.cart;
                        
    
                    })
                    .catch(error => {
                        this.message = error;
            })
        }
      }
    };
    
    
    
    
    </script>
    
    <style src="../css/style.css">
    </style>
    