let User =  JSON.parse(localStorage.getItem('users')) || [];

let signup = () => {
    let name = document.getElementById('name').value.trim()
    let password =document.getElementById('password').value.trim()
    let btn = document.getElementById('signup')
    let NewUser = {
        name ,password
    }
    if(name === '' , password === ''){
        alert('please input valid Informmations')
    }
    else{
        btn.textContent='loading...'
        let find = User.find(NewUser =>  NewUser.name === name && NewUser.password === password );
        if(find){
            alert('User already exist')
        }
        else{
            User.push(NewUser)
            localStorage.setItem("SignUser", JSON.stringify(User))
            setTimeout(
                () => {
                window.location.href = 'cart.html'
                btn.textContent='Sign up'
            },2000)
            }
    }
}