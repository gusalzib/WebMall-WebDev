<template>

  <div class="signup-container">
    <form id="signup-form" class="signup-form"  method="POST">
        <label>First name: </label>
        <input v-model="buyer.fname" type="text" id="fname"/>
        </br> 
        <label>Last name: </label>
        <input v-model="buyer.lname" type="text" id="lname"/>
        </br>
        <label>Middle name: </label>
        <input v-model="buyer.minit" type="text" id="minit"/>
        </br>
        <label>Phone number: </label>
        <input v-model="buyer.phone_number" type="text" id="phone_number"/>
        </br>
        <label>Email: </label>
        <input v-model="buyer.email" type="email" id="email"/>
        </br>
        <label>Street: </label>
        <input v-model="buyer.street" type="text" id="street"/>
        </br>
        <label>Zipcode: </label>
        <input v-model="buyer.zipcode" type="text" id="zipcode"/>
        </br>
        <label>City: </label>
        <input v-model="buyer.city" type="text" id="city"/>
        </br>
        <label>Password:</label>
        <input v-model="buyer.password" type="password" id="password"/>
        <button id="update-button" class="submit-button signup-submit-button" v-on:click="signup()" type="button">Sign up</button>
    </form>
    <div class="signup-info-message">Already have an account? </br> <router-link class="login-link" to="/login">Login here.</router-link></div>
  </div>
  <div id="confirmation_message" class="confirmation_message">{{ confirmation_message }}</div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'


export default {
  name: 'signup',
  data() {
    return {
        message: 'none',
        buyer: {
              fname: '',
              lname: '',
              minit: '',
              phone_number: '',
              email: '',
              street: '',
              zipcode: '',
              city: '',
              password: ''
        },
        confirmation_message:""
    }
  },
  methods: {
      async signup() {
          try {
              var response = await Api.post('/signup', this.buyer);
              if (response.status === 200) {
                  // response.redirect('/signupConfirmation')
                    document.getElementById("signup-form").reset();
                    document.getElementById("confirmation_message").style.display = "block";

                    this.confirmation_message = "Signup successfull!";
                    this.confirmation_message = "Signup successfull!";
                    setTimeout(()=>{
                      this.triggerConfetti();
                    }, 1000);
                    setTimeout(()=>{  
                      window.location.replace( "/login");
                    }, 3000);
              } else {
                this.confirmation_message = "Signup failed. Please try again!";
                
              }
          } catch (error) {
              this.message = error.message;
        }
      }, 
      triggerConfetti() {
        const defaults = {
            spread: 360,
            ticks: 50,
            gravity: 0,
            decay: 0.94,
            startVelocity: 30,
            shapes: ["star"],
            colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
            };

        confetti({
            ...defaults,
            particleCount: 40,
            scalar: 1.2,
            shapes: ["star"],
        });

        confetti({
            ...defaults,
            particleCount: 10,
            scalar: 0.75,
            shapes: ["circle"],
        });
        setTimeout(shoot, 0);
        setTimeout(shoot, 100);
        setTimeout(shoot, 200);
      }
    
  }
}
</script>

<style src="../css/style.css"></style>
