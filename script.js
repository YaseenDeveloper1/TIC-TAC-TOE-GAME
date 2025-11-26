
var count = 1;
function print(number)
{
   if(count<=9){
        if(count%2!=0){

            if(document.getElementById(number.id).innerHTML != "X" && document.getElementById(number.id).innerHTML != "O" ){

         
            document.getElementById(number.id).innerHTML = "X";

            document.getElementById('turn').innerHTML = "Player2(O) Turn";
         }
        }
        else {
            if(document.getElementById(number.id).innerHTML != "X" && document.getElementById(number.id).innerHTML!= "O" ){

           
            document.getElementById(number.id).innerHTML = "O";

            document.getElementById('turn').innerHTML = "Player1(X) Turn";
        }
         }
        
       
         count++;
         
         if(combination()){
             
            winner();
           
            
            reset();
         }

   }
    
    else{
        alert("Finished")
        reset();
        
    }
    
    
}

      // Function For resetting All Values
function reset()
{
        document.getElementById('box1').innerHTML = "";
        document.getElementById('box2').innerHTML = "";
        document.getElementById('box3').innerHTML = "";
        document.getElementById('box4').innerHTML = "";
        document.getElementById('box5').innerHTML = "";
        document.getElementById('box6').innerHTML = "";
        document.getElementById('box7').innerHTML = "";
        document.getElementById('box8').innerHTML = "";
        document.getElementById('box9').innerHTML = "";
        count = 1;

        document.getElementById('turn').innerHTML = "LET'S PLAY TIC TAC TOE";

       
        
}

    // All Possibilities

function combination(){
          // For Rows
    // For box1,box2,box3,
    if(document.getElementById('box1').innerHTML!="" && document.getElementById("box1").innerHTML == document.getElementById("box2").innerHTML 
    && document.getElementById("box2").innerHTML == document.getElementById("box3").innerHTML  ){
              return true
              
    }
            // For box4,box5,box6
    else if(document.getElementById('box4').innerHTML!="" && document.getElementById("box4").innerHTML == document.getElementById("box5").innerHTML 
     && document.getElementById("box5").innerHTML == document.getElementById("box6").innerHTML  ){
         return true
     }
     // For box7,box8,box9 
    else if(document.getElementById('box7').innerHTML!="" && document.getElementById("box7").innerHTML == document.getElementById("box8").innerHTML 
     && document.getElementById("box8").innerHTML == document.getElementById("box9").innerHTML  ){
         return true
     }
            
                // For Columns
      // For box1,box4,box7
      
    else if(document.getElementById('box1').innerHTML!="" && document.getElementById("box1").innerHTML == document.getElementById("box4").innerHTML 
      && document.getElementById("box4").innerHTML == document.getElementById("box7").innerHTML  ){
          return true
      }
       // For box2,box5,box8
      
      else if(document.getElementById('box2').innerHTML!="" && document.getElementById("box2").innerHTML == document.getElementById("box5").innerHTML 
       && document.getElementById("box5").innerHTML == document.getElementById("box8").innerHTML ){
           return true
       }
        // For box3,box6,box9
      
        else if(document.getElementById('box3').innerHTML!="" && document.getElementById("box3").innerHTML == document.getElementById("box6").innerHTML 
        && document.getElementById("box6").innerHTML == document.getElementById("box9").innerHTML ){
            return true
        }

         // For Diagonals

          // For box1,box5,box9
      
          else if(document.getElementById('box1').innerHTML!="" && document.getElementById("box1").innerHTML == document.getElementById("box5").innerHTML 
        && document.getElementById("box5").innerHTML == document.getElementById("box9").innerHTML ){
            return true
        }

         // For box1,box5,box9
      
         else if(document.getElementById('box1').innerHTML!="" && document.getElementById("box1").innerHTML == document.getElementById("box5").innerHTML 
         && document.getElementById("box5").innerHTML == document.getElementById("box9").innerHTML ){
             return true
         }
          // For box3,box5,box7
      
          else if(document.getElementById('box3').innerHTML!="" && document.getElementById("box3").innerHTML == document.getElementById("box5").innerHTML 
        && document.getElementById("box5").innerHTML == document.getElementById("box7").innerHTML ){
            return true
        }
else{
    return false
}

}


function winner(){
    if(document.getElementById('box1').innerHTML=="X" && document.getElementById("box2").innerHTML=="X" && document.getElementById("box3").innerHTML == "X"){
           
            

              alert('player1(X) is Winner')
              
    }
    else if(document.getElementById('box4').innerHTML=="X" && document.getElementById("box5").innerHTML=="X" && document.getElementById("box6").innerHTML == "X"){
        alert('player1(X) is Winner')
        
}
else if(document.getElementById('box7').innerHTML=="X" && document.getElementById("box8").innerHTML=="X" && document.getElementById("box9").innerHTML == "X"){
    alert('player1(X) is Winner')   
}

else if(document.getElementById('box1').innerHTML=="X" && document.getElementById("box4").innerHTML=="X" && document.getElementById("box7").innerHTML == "X"){
    alert('player1(X) is Winner')   
}
else if(document.getElementById('box2').innerHTML=="X" && document.getElementById("box5").innerHTML=="X" && document.getElementById("box8").innerHTML == "X"){
    alert('player1(X) is Winner')   
}
else if(document.getElementById('box3').innerHTML=="X" && document.getElementById("box6").innerHTML=="X" && document.getElementById("box9").innerHTML == "X"){
    alert('player1(X) is Winner')   
}
else if(document.getElementById('box1').innerHTML=="X" && document.getElementById("box5").innerHTML=="X" && document.getElementById("box9").innerHTML == "X"){
    alert('player1(X) is Winner')   
}
else if(document.getElementById('box3').innerHTML=="X" && document.getElementById("box5").innerHTML=="X" && document.getElementById("box7").innerHTML == "X"){
    alert('player1(X) is Winner')   
}

else{
    alert("Player2(O) Is Winner")
}

    
}



    
    

