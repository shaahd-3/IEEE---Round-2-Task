IEEE Round 2 Task 

 Programming
# 1

 function repeatLetters (word, number) {
 
if(typeof word!== "string") {

throw new Error("Word must be a string"); }

if ( number<1){

throw new Error("number must be at least 1"); }

let result = "" ;

for (let i =0 ; i < word.length; i++) {

  result += word[i].repeat(number);
 }
return result;
} 

# 2

Answer : Array


