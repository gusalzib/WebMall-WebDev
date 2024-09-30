<template>

<div class="Cart"></div>
    <p class="cart-text">This is my text.</p>
    <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button>
      <p class="col-xl-9">This is an error message:  {{ message }}</p>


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
.cart{
    background-color: #828a95;
}
.cart-text{
    position: relative;
    padding-top: 70px;

}
.cart-card-container{
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;

    gap:  20px;
    
    background-color: var(--columbia-blue-darker);
    border-radius: 10px;
    box-shadow: var(--heavy-shadow);
}
.cart-card{
    display: flex;
    width: 90%;
    max-width: 800px;
    margin: 10px auto;
    gap: 10px;
    align-items: center;
    border: 1px solid #828a95;
    padding: 20px;
    border-radius: 10px;
    background-color: #ffffff;;
    
}
.cart-picture-card{
    flex: 1;
    max-width: 150px;
    gap: 10px;
    
    
    border-radius: 10px;
    
}
.cart-picture-card img{
    width: 100%;
    height: auto;
    border-radius: 10px;
}
.cart-text-card{
    flex-direction: column;
    flex: 2;

    margin: 10px,10px;
    float: right;
    
    display: flex;
    align-items: center;
}
.cart-counter{
    display: flex;
    flex-direction: column;
    
}
.cart-upper-part{
    display: flex;
    flex-direction: row;
}
.cart-lower-part{
    flex-direction: column;
}

</style>