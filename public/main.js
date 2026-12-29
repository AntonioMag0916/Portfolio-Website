
if (!getCookie("role")) {
    setCookie("role", "guest", 1);
}


let role = getCookie("role");
checkIfAdmin(role);


function setCookie(name, value, hours) {
    let expires = "";

    if (hours) {
        const date = new Date();
        date.setTime(date.getTime() + (hours * 60 * 60 * 1000));

        expires = "; expires=" + date.toUTCString();
    }

    document.cookie = name + "=" + value + expires + "; path=/";
}


function getCookie(cname) {
    let name = cname + "=";

    let decodedCookie = decodeURIComponent(document.cookie);

    let ca = decodedCookie.split(';');

    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
            
        }
        if (c.indexOf(name) == 0) {
            
            return c.substring(name.length, c.length);
        }
        
    }
    return "";
}

function checkIfAdmin(role) {
    
    if (role == "admin") {
        document.getElementById("hint").innerHTML = "You got it!";
        document.getElementById("secret").innerHTML = "Good job, you are admin! ANT{yOu_fOUNd_me}";
    }
    else{
        document.getElementById("hint").innerHTML = "You have found the secret page! Well done but you are not done yet. Is there some kind of way to become 'admin'?"
        document.getElementById("secret").innerHTML = "Access denied, you are guest.";
    }

}
