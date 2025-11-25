document.getElementById("eform").addEventListener("submit" , function(e){
    e.preventDefault();


    let figure = document.querySelector('input[name="fig"]:checked').value;
    console.log(figure);

    switch(figure){ 
        case "triangle" : let a = prompt("Enter side length"); 
         document.getElementById("output").innerHTML="Area"+Math.sqrt(3)/4*a*a;
        break;

        case "square": let l=prompt("Enter side length") ; document.getElementById('output').innerHTML="Area"+l*l;
        break;

        case "rectangle" : let s = prompt("Enter the Length") ; let b = prompt("Enter the bredth") ; document.getElementById("output").innerHTML="Area"+s*b;break;

        case "circle" : let r= prompt("Radius of the circle") ; document.getElementById("output").innerHTML="Area"+3.14*r*r;break;


    }
 

})