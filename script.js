function validate()
{
    var usarname=document.getElementById("username").Value;
    var password=document.getElementById("password").Value;
    if(username=="admin"&& password=="user")
        {
        alert("login succesfully");
        return false;
    }
    else
    {
       alert("login failed");
    }
}

function um() {
  window.open("login.html");

}