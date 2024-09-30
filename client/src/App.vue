<template>
  <div id="app">
    <div id="nav">
      
      <router-link id="nav-links" to="/">Home</router-link>
      <router-link id="nav-links" to="/products">Products</router-link>
      <router-link id="nav-links" to="/">About us</router-link>
      <router-link id="nav-links" to="/">Stores</router-link>
      <router-link id="nav-links" to="/">Login</router-link>
      <router-link id="nav-links-carts" to="/carts"> <img id="cart-icon" src="/shopping-cart.png"></router-link>
    </div>
    <!-- Render the content of the current page view -->
     <!-- <a href="https://www.flaticon.com/free-icons/shopping-cart" title="shopping cart icons">Shopping cart icons created by Freepik - Flaticon</a> -->
    <router-view/>
  </div>
</template>

<style>

#nav{
  width: 100%;
  position: fixed;
  background-color: #ceeaf7;
  padding: 20px;
  
  
}

#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  background-color: #828a95;
  padding: 0px;
}


#cart-icon{

  width: 70px;
  height: 50px;
  position: fixed;
  top: 5px;
  right: 10px;
  
}



#nav-links{
  border: 1px var(--slate-gray) solid;
  text-decoration: none;
  color: black;
  padding: 10px 20px;
  background-color: #d5c9df;
  border-radius: 8px;
  margin: 0 5px;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 15px 25px, rgba(0, 0, 0, 0.05) 0px 5px 10px;
}
#nav-links:hover{
  background-color:#dcbbcb;
}
</style>
