
        function setusername(userName) {
            this.userName=userName
        }
        //after ececuting all the variables become gayab means vansihes so use call

        function createUser(username,mail,password)
        {
            setusername.call(this,username) //holds the refernce of this username function
            this.mail=mail;
            this.password=password;
        }

        const chai=new createUser("chai","r@gmial.com","123");
        console.log(chai);

// We use call and bind to control the value of this inside a function.
// In JavaScript, this is not fixed — it depends on how a function is called, not where it’s written.
// That’s the root of the confusion.
//call() → Press the button now
//bind() → Tape the remote to a specific TV forever