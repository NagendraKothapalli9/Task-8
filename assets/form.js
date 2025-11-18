

function formValidation() {
    
    document.getElementById('demo').innerHTML = '';
    document.getElementById('demo1').innerHTML = '';
    document.getElementById('demo2').innerHTML = ''; 
    document.getElementById('demo3').innerHTML = '';
    document.getElementById('demo4').innerHTML = '';
    document.getElementById('demo5').innerHTML = '';
    document.getElementById('demo6').innerHTML = '';
    document.getElementById('demo7').innerHTML = '';
    document.getElementById('demo8').innerHTML = '';
    document.getElementById('demo9').innerHTML = '';
    
    let temp = 10;

    //name js
    let Name = document.getElementById('name').value ;

    if((Name.trim() === '') || (Name.trim() === null) ){
        document.getElementById('demo').innerHTML = 'Name block should not be empty ';
        return;
    }
    else if(Name.charAt(0) !== Name.charAt(0).toUpperCase() ){
        document.getElementById('demo').innerHTML = 'First letter of name must be capital';
        return;    
    }
    else if(!(/^[A-Z a-z]+$/.test(Name))){
        document.getElementById('demo').innerHTML =  'Must Contain only letters ';
        return;
    }
     else if(Name.length < 3){
     document.getElementById('demo').innerHTML =  "Name should contain atleast 3 characters";
        return;
    }
    else{
        document.getElementById('demo').innerHTML = '';
        temp--;
    }

   //email js
    let Email = document.getElementById('email').value;

    let emailregex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;

    if(Email.length <= 0){
          document.getElementById('demo1').innerHTML = 'Email Field should not be empty ';
        return;      
    }
    else if(!emailregex.test(Email)){
        document.getElementById('demo1').innerHTML = 'Email should contain @example.com ';
        return;
    }
    else{
        document.getElementById('demo1').innerHTML = ' '; 
        temp--;
    }
    
    //password js
    let Password = document.getElementById('password').value

    if(!/[A-Z]/.test(Password)){
    document.getElementById("demo8").innerHTML = 'password must contain minimum one uppercase alphabet';
       return;
    }
     
     else if(!/[a-z]/.test(Password)) {
     document.getElementById("demo8").innerHTML = 'password must contain minimum one lowercase alphabet';
       return;
    }
  
     else if(!/[0-9]/.test(Password)) {
     document.getElementById("demo8").innerHTML = 'password must contain minimum one number';
     return;
    }
      else  if(Password.length < 8) {
    document.getElementById("demo8").innerHTML = 'password must contain minimum eight characters';
      return;
    }
    else if(!/[@$!%*?&]/.test(Password)) {
    document.getElementById("demo8").innerHTML = 'password must contain @$!%*?& one of this symbols';
      return;
    }
     else {
    document.getElementById("demo8").innerHTML = ' ' ;
    temp--;
    }

    //   confirm password
     let ConPassword = document.getElementById('conpassword').value
   
     if((ConPassword === '') ||(ConPassword === null)){
       document.getElementById('demo9').innerHTML = 'confirm password must be filled';
      return;
     }
    else if(ConPassword !== Password){
     document.getElementById('demo9').innerHTML = 'Password and confirm Password must be same';
     return;

    }
     else{
     document.getElementById('demo9').innerHTML = '';
     temp--;
    }

   //dob js
     const birthDate1 = document.getElementById('date').value;  
     const birthDate = new Date(birthDate1);
     const today = new Date();
     const minAge = 18
     let age = today.getFullYear() - birthDate.getFullYear();
     const monthDifference = today.getMonth() - birthDate.getMonth();
     if((birthDate1 === '')||(birthDate1 === null)){
     document.getElementById('demo2').innerHTML = 'Please enter Your dob';
        return; 
    }
      else if (birthDate.getFullYear() > today.getFullYear() ){
       document.getElementById('demo2').innerHTML = 'birthyear not greater than current year';
       return;
    }
     else if (age < minAge || monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
       document.getElementById('demo2').innerHTML = 'Age Must greater than or equal to 18years';
        return;  
    }
  
    else {
      document.getElementById('demo2').innerHTML = ' ';
      temp--;
    }

    // gender js
    let Radio = document.querySelectorAll('input[name="radio"]');
    
        let isChecked1 = false;
     
    for(let i=0;i< Radio.length;i++){
        if(Radio[i].checked){
            isChecked1 = true;
            break;
        }
    }
    if(isChecked1){
     document.getElementById('demo3').innerHTML = '';
        temp--;   
    }
    else{
       document.getElementById('demo3').innerHTML = 'Please select Gender';
        return;
    }
    // mobile number js  
    let Number =  document.getElementById('number').value ;
    
    
   if((Number === null) ||  (Number === '') ){
         document.getElementById('demo4').innerHTML = 'Number block should not be empty ';
        return;
    }
   
    else if(Number.charAt(0) < 6){
         document.getElementById('demo4').innerHTML = 'starting number should  contain 6 and more than 6 ';
        return;  
    }
    else if((Number.length < 10) || (Number.length > 10) ){
          document.getElementById('demo4').innerHTML =  'Must contain  10 digits' ;
        return;    
    } 
    else{
         document.getElementById('demo4').innerHTML = ' ';
         temp--;
    }
    
    //country

    let Country = document.getElementById('country').value;

    if(Country === " "){
        document.getElementById('demo5').innerHTML = 'Must select one value'
        return;
    }
    else{
        document.getElementById('demo5').innerHTML = ' '
         temp--
    }
   
    // expertise js
    let Expertise = document.querySelectorAll('input[name="check"]');
    let isChecked = false;
    for(let i=0;i< Expertise.length;i++){
       if(Expertise[i].checked){
        isChecked = true;
        break;
       } 
      }

    if(isChecked){
     document.getElementById('demo6').innerHTML = '' ;
     temp--; 
    }
    else{
     document.getElementById('demo6').innerHTML = 'Please select your skill' ;
        return;
    }
  

    // address js
    let Address = document.getElementById('address').value ;

    if((Address === '')||(Address === null)){
     document.getElementById('demo7').innerHTML = 'Please enter your address' ;
        return;
    }
    else if(Address.length < 20){
     document.getElementById('demo7').innerHTML = 'address should contain atleast 20 characters' ;
       return;
    }
    else{
      document.getElementById('demo7').innerHTML = '';
         temp--;
    }
    
     // modal show js
    if (temp === 0) {
       console.log('Form is valid. Showing modal.');
       
       const myModal = new bootstrap.Modal(document.getElementById('Modal'));
       myModal.show();                           
       
       document.getElementById('myForm').reset() ;
    } 
      }
     //  validation function closed


     //submit reset prevent js
    document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById('myForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();  
        formValidation();    
          });
    });



 