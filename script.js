
document.querySelector('button').onclick = ip();
function ip (){
    fetch('https://api.ipify.org/?format=json')
    .then((response)=>{
        console.log(response)
        return response.json()
    })
    .then((data)=>{
        console.log(data)
        ipInfo(data)
        
    })
    .catch((err)=>{
        console.log(err);
        alert("Ошибка");
    })
}

function ipInfo(ip){
    fetch(`https://ipinfo.io/${ip.ip}/geo`)
    .then((response)=>{
        return response.json();
    })
    .then ((data)=>{
        console.log(data)
        getIpInfo(data);
    }) 
    
}

function getIpInfo(ipInfo){
    document.querySelector('main').innerHTML =
    `
    <h1>Определитель адреса</h1>
        <div class="position">
            <table>
                <tr>
                    <td>Ваш ip</td>
                    <td>${ipInfo.ip}</td>
                </tr>
                <tr>
                    <td>Страна: </td>
                    <td>${ipInfo.country}</td>
                </tr>
                <tr>
                    <td>Город: </td>
                    <td>${ipInfo.city}</td>
                </tr>
                <tr>
                    <td>Регион: </td>
                    <td>${ipInfo.region}</td>
                </tr>
            </table>
        </div>
        <button onclick="ip()">Повторный запрос</button>
    
    
    
    `
}
