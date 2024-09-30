<template>
  <div id="app">

    <div id="nav">
      <div class="menu-icon"><img src="../public/menu-bar.png" @click="toggleMenu()"></div>
      <router-link class="nav-links" to="/">Home</router-link>
      <router-link class="nav-links" to="/products">Products</router-link>
      <router-link class="nav-links" to="/">About us</router-link>
      <router-link class="nav-links" to="/">Stores</router-link>
      <router-link class="nav-links" to="/buyers">Buyer</router-link>
      <router-link class="nav-links" to="">Order</router-link>
      <router-link class="nav-links" to="/login">Login</router-link>
      <router-link class="nav-links" to="/signup">Sign up</router-link>
      <router-link class="nav-links-cart" to="/carts"><a href="/cart" > <img id="cart-icon" src="../public/shopping-cart.png"> </a></router-link>
    </div>

    <div id="nav-mobile-view" class="toggled">
      <div class="menu-icon"><img src="../public/menu-bar.png" @click="toggleMenu()"></div>
      <router-link class="nav-links-mobile-view top-link" to="/">Home</router-link>
      <router-link class="nav-links-mobile-view" to="/products">Products</router-link>
      <router-link class="nav-links-mobile-view" to="/">About us</router-link>
      <router-link class="nav-links-mobile-view" to="/">Stores</router-link>
      <router-link class="nav-links-mobile-view" to="/buyers">Buyer</router-link>
      <router-link class="nav-links-mobile-view" to="">Order</router-link>
      <router-link class="nav-links-mobile-view" to="/login">Login</router-link>
      <router-link class="nav-links" to="/signup">Sign up</router-link>
      <router-link class="nav-links-cart" to="/carts"><a href="/cart" > <img id="cart-icon" src="../public/shopping-cart.png"> </a></router-link>
    </div>


    <!-- Render the content of the current page view -->
     <!-- <a href="https://www.flaticon.com/free-icons/shopping-cart" title="shopping cart icons">Shopping cart icons created by Freepik - Flaticon</a> -->
    <router-view/>
  </div>
</template>
<script>
export default {
  methods: {
    toggleMenu() {
        var menu = document.getElementById('nav-mobile-view');
      if (menu.style.display === 'flex') {
          menu.classList.remove('toggled');
          menu.style.display = 'none';
        } else {
          menu.classList.add('toggled');
          menu.style.display = 'flex';
        }
    }
  }
}

</script>
<style src="@/css/style.css"></style>
