<template>

<div class="Cart"></div>
    <!-- <p class="cart-text">This is my text.</p> -->
    <!-- <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button> -->
      <p class="error_message">  {{ message }}</p>


<div class="cart-card-container" v-if="cartProducts.length >  0">
    <div v-for="product in products" :key="product._id" class="cart-card"> 
        <div class="cart-picture-card">
            <img :src="`../public/product_images/${product.image}`" alt="Product Image" />
        </div>
        <div class="cart-text-card">
            <p id="product-name"> {{ product.name }} </p>
            <p id="product-price"> {{ product.price }} SEK</p>
            <p id="product-discount">{{ product.discount }} SEK </p>
            <!-- <p id="product-description"> {{ product.description }}</p> -->
        </div>
        <div class="cart-counter"> 
            <div class="cart-upper-part">
                <button class="minus-button" @click="removeOneProductFromCart(product._id)" >-</button>
                <div class="counter-square">{{ getProductQuantity(product._id ) }}</div>
                <button class="plus-button" @click="putProductInCart(product._id)">+</button>
            </div>
            <div class="cart-lower-part">
                <p class="number-of-items">items:<br>{{ getProductQuantity(product._id ) }}</p>
                <p class="total_sum">Total: {{ (getProductQuantity(product._id ) * product.price)  }}  </p>
            </div>
          
        </div>
    </div>
    <img :src="`/product_images/bin_1696942.png`" alt="Garbage bin" v-on:click="removeAllProductsFromCart()" class="garbage-bin"/>
    <div class="summary-box"> summary box 
        <div class="inside-summary-box">
            <div class="left-side">
                <p id="top"> Summary of your cart:</p>
                <p id="bottom"> number of products in cart: {{ numberOfProducts }}<br> total sum of products in cart: {{ cart_total_sum }} SEK
                </p>
            </div>
            <!-- <div class="middle">Im in the middle</div> -->
            <div class="right-side">
                <p id="top-text"> do you want to place an order <br>
                    of the content in your cart?</p>
                <button class="order-button"> place an order</button>
            </div>
        </div>
    </div>

</div>
<div class="error_message" style="margin-top: 100px;" v-else> Your cart is currently empty!</div>




    </template>
    
    <script>
    import { Api } from '@/Api'
    import axios from 'axios';
    export default {
        name: "Carts",
        data() {
        return {
            cart: null,
            message: 'none',
            cartProducts: [],
            productID: [],
            products: [],
            quantityList: [],
            productAndQuantity: [],
            cart_id: null,
            cart_total_sum : 0,
            numberOfProducts: 0,
            
            
        }
    },
    
    mounted() {
        this.getCartById();

        
        },
    methods: {
        
        getCartById() {
                Api.get("/carts/getCart",{withCredentials:true})
                    .then(response => {
                        
                        this.cart = response.data.cart;
                        this.cartProducts = this.cart.products;
                        this.cart_id = this.cart._id;
                        this.cart_total_sum = this.cart.total_sum;
                        
                        for (let i = 0; i <= this.cartProducts.length-1; i++){
                            this.productID[i] = this.cartProducts[i].product_id;
                            this.numberOfProducts = this.numberOfProducts + this.cartProducts[i].product_quantity;
                            this.quantityList[i]=this.cartProducts[i].product_quantity;
                            
                            const newProduct = {
                                cartProduct_id : this.cartProducts[i].product_id,
                                product_quantity: this.cartProducts[i].product_quantity
                            }
                            this.productAndQuantity.push(newProduct);
                        }
                        this.getProductsInfo();
                    })
                    .catch(error => {
                        this.message = error.message;
            })
        },
        getProductsInfo() {
            for (let i = 0; i<= this.cartProducts.length-1; i++){
                Api.get(`/products/${this.productID[i]}`).then(response => {
                    if (response.status === 200) {
                        this.products[i] = response.data;
                    } else {
                        this.message = error.message;
                    }
                })
            }
        },
        getProductQuantity(product_id ){
            const product = this.productAndQuantity.find(products => products.cartProduct_id === product_id)

            return product.product_quantity;
        },
    
        putProductInCart(product_id){
            Api.put(`/carts/${this.cart_id}/${product_id}`)
                .then(response => {
                
                    this.getCartById();
                    location.reload()
                })
                .catch(error => {
                    this.message = error.message;
                })
        },
        removeOneProductFromCart(product_id){
            Api.put(`/carts/removeProduct/${this.cart_id}/${product_id}`)
                .then(response => {
                    this.getCartById().reload();
                    //location.reload();
                
                })
                .catch(error => {
                    this.message = error.message
                })
        },
        removeAllProductsFromCart(){
            Api.put(`/carts/emptyCart/${this.cart_id}`)
                .then(response => {
                    this.message = response.data
                })
            this.getCartById()
        }

      }
    }
    
    
    
    
    </script>
    
    <style src="../css/style.css">
    </style>
    