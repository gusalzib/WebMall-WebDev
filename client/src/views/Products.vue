<template>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <div>
    <b-container fluid>
      <b-button class="btn_message" variant="primary" v-on:click="getProducts()">Get products</b-button>
      <p class="col-xl-9">This is an error message:  {{ message }}</p>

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

    </br>
        <button id="filter-submit-button">Apply Filter</button>
      </div>
      <div class="cards-container">
        <li v-for="product in products" :key = "product._id">
            <div id="product-card">
                
                <img id="product-image" :src="`../public/product_images/${product.image}`" alt="Product image"/>
                <!-- {{ product }} -->
                <h3 id="product-name">{{ product.name }}</h3>
                <p id="product-price"> {{ product.price }} SEK</p>
                <p id="product-discount"> {{ product.discount }} SEK</p>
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
  name: 'products',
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
}
</script>

<style>
:root{
    --heavy-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px, rgba(0, 0, 0, 0.22) 0px 10px 10px;
    --light-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px;
    --slate-gray: #828a95;
    --columbia-blue-lighter: #ceeaf7;
    --columbia-blue-darker: #ccd7e4;
    --thistle: #d5c9df;
    --pink-lavendar: #dcb8cb;
    
    


}
.btn_message {

  margin: 5em auto;
  color: red;
}
.fs-4{
  color: red;
}
li{
    list-style: none;
}
.cards-container{
    width: 100%;
    height: 10%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 3fr));
    gap: 10px;
    padding: 20px;
    background-color: var(--columbia-blue-darker);
    border-radius: 10px;
    box-shadow: var(--heavy-shadow);
}
#product-card{

    width: 100%;
    height: 100%;
    border: 2px #828a95 solid;
    background-color: rgb(255, 255, 255);
    box-shadow: var(--heavy-shadow);
    color: whitesmoke;
    border-radius: 10px;
    margin: 5px;

}
#product-image{
    width: 100%;
    height: 250px;
    border-radius: 10px;
}

#product-name{
    color: black;
}

#product-price{
    color: red;
    font-size: 1.4rem;
}

#product-discount{
    color: #33AD15;
    font-size: 1.3rem;
    text-decoration: line-through;
}

/* ===========================Product Filter================================ */
.product-filter{
    width: 55%;
    height: 100px; 
    margin: 5% auto;
    border-radius: 10px;
    border: 2px var(--slate-gray) solid;
    background-color: #ccd7e4;
    box-shadow: var(--heavy-shadow);
    padding: 20px;
}

#selection{
    width: 200px;
    padding: 5px;
    margin: auto 20px;
    box-shadow: var(--light-shadow);    
    
}

.search-container{
    display: inline-block;
    margin: auto;
}

.search-container input[type="text"]{
    padding: 5px;
    border-radius: 10px;
    box-shadow: var(--light-shadow);   

}

.search-container button {

  padding: 6px 10px;
  margin-top: 8px;
  margin-right: 16px;
  background: transparent;
  font-size: 17px;
  border: none;
  cursor: pointer;
}

#filter-submit-button{
    color: black;
    border-radius: 10px;
    padding: 5px;
    margin-left: 50px;
    background-color: var(--pink-lavendar);
    border: 1px var(--slate-gray) solid;
    box-shadow: var(--heavy-shadow);

}
#filter-submit-button:hover{
    background-color: var(--thistle);


}

</style>
