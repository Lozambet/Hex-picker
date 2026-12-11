const button = document.getElementById('theme-switch')
const html = document.documentElement

button.addEventListener('click', ()=>{
    html.setAttribute('theme', html.getAttribute('theme')==='light' ? 'dark':'light')
})