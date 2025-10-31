



const registrationController =(req,res)=>{
  let {username,email,phonenumber,password} = req.body
   if (!username) {
     res.send('please enter your username');

   }else if (!email) {
     res.send('please enter your email');

   }else if (!phonenumber) {
     res.send('please enter your phonenumber');

   }else if (!password) {
     res.send('please enter your password');
     
   }else{
    res.send('All Data Received Successfully')
   }
   




}

module.exports = registrationController