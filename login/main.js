const { createApp } = Vue;
createApp({
    data(){
        return {
            email: "", password: ""
        }
    },
    mounted(){
        if(localStorage.getItem('avrt_auth')){
            window.location.href = avrt.startURL;
        }
    },
    methods: {
        async login(){
            const response = await fetch(avrt.loginCGIURL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: this.email, password: this.password })
              });
              
              if (response.ok) {
                const data = await response.json();
                localStorage.setItem('avrt_auth', JSON.stringify(data));
                window.location.href = avrt.startURL;
              } else {
                alert("Login Failed");
              } 
        }
    }
}).mount("#main-container");
