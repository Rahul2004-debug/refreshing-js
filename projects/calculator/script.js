let input=document.querySelector(".inputbox");
//console.log(input);

let buttons=document.querySelectorAll("button")
//console.log(buttons);

let string="";
let arr=Array.from(buttons)

arr.forEach(button=>{
    button.addEventListener("click",(e)=>{

        if(e.target.innerHTML=="=")
        {
            try {
                string=eval(string)
                input.value=string
                return;
                
                return
            } catch (error) {
                console.log("Error");
                
            }
        }
        else if(e.target.innerHTML=="AC")
        {
            string="";
            input.value='0';
            return;
        }
        else if(e.target.innerHTML=="Del")
        {
            string=string.substring(0,string.length-1);
            input.value=string;
            return
        }
        else
        {
             string+=e.target.innerHTML;
            input.value=string;
        }
           
    })
}
)

