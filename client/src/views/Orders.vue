<template>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <div>
    <b-container fluid>
      <!-- <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button> -->
      <p id="error_message">This is an error message:  {{ message }}</p>

        
      <div class="cards-container">
        <li v-for="order in orders" :key = "order._id">
            <div class="order-card-background">
                <div id="order-card">
                    <p id="order-id"><strong>OrderID:</strong> {{ order._id }}</p>
                    <p id="order-name"><strong>Buyer ID:</strong> {{ order.buyer_id }}</p>
                    <p id="order-street"><strong>Street:</strong> {{ order.street }}</p>
                    <p id="order-city"><strong>City:</strong> {{ order.city }}</p>
                    <p id="order-zipcode"><strong>Zipcode:</strong> {{ order.zipcode }}</p>
                    <p id="order-order_number"><strong>Order Number:</strong> {{ order.order_number }}</p>
                    <p id="order-status"><strong>Status:</strong> {{ order.status }}</p>
                    <p id="order-total_sum"><strong>Total:</strong> {{ order.total_sum }} SEK</p>

                </div>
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
  name: 'orders',
  data() {
    return {
        message: 'none',
        orders: [],
        
    }
    },
    mounted() {
            this.getOrders();
    },
    methods: {
        getOrders() {
            Api.get('/orders')
                .then(response => {
                    
                    this.orders = response.data;

                })
              .catch(error => {
                document.getElementById('error_message').innerHTML = error.message;
                    this.message = error;
        })
      }
  }
}
</script>

<style src="../css/style.css"></style>
