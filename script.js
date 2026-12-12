const sliders = document.getElementById('sliders')
const input = document.getElementById('input')
const col_preview = document.getElementById('col-preview')
const card1 = document.getElementById('card1')
const copy = document.getElementById('copy')
const theme_switch = document.getElementById('theme-switch')

class slider {
    constructor(label, min, max, step=1, start_value){
        this.label=label;
        this.output_id=`${label}-count`;
        this.track_id=`${label}-track`;
        this.track_El=null
        this.outp_El=null
        this.min=min
        this.max=max
        this.step=step
        this.start_value=start_value ?? (max+min)/2
    }
    html(){
        const title = document.createElement('h4')
        const output = document.createElement('h3')
        const range = document.createElement('input')
        const div = document.createElement('label')

        title.textContent=this.label
        title.classList.add('title')
        title.setAttribute('id', this.label)
        title.style.marginTop='auto'
        title.style.marginBottom='auto'

        output.setAttribute('id', this.output_id)
        output.textContent=`${this.start_value}`

        range.setAttribute('type', 'range')
        range.setAttribute('oninput', `document.getElementById('${this.output_id}').textContent=this.value`)
        range.setAttribute('min', `${this.min}`)
        range.setAttribute('max', `${this.max}`)
        range.setAttribute('step', `${this.step}`)
        range.setAttribute('value', `${this.start_value}`)
        range.setAttribute('id', this.track_id)
        range.style.gridTemplateRows='1fr 1fr'

        div.classList.add('slider')
        div.append(title, output, range)

        this.track_El=range
        this.outp_El=output
        return div
    }
}

// Questa è ai, vabbè
function hslToHex(h, s, l, a=1) {
    s /= 100
    l /= 100
    const k = n => (n + h / 30) % 12
    const f = n => {
        const x = k(n)
        const c = l - s * Math.min(l, 1-l)
                    * Math.max(-1, Math.min(x-3, 9-x, 1))

        return Math.round(255 * c)
    }
    const toHex = n => n.toString(16).padStart(2, '0')
    const r = f(0)
    const g = f(8)
    const b = f(4)
    const alpha = Math.round(a * 255)
    return `#${toHex(r)}${toHex(g)}${toHex(b)}${toHex(alpha)}`}

// anche questa Ai
function hex_to_hsla(hex) {
    hex = hex.replace('#', '')
    if (hex.length === 3 || hex.length === 4) {
        hex = [...hex].map(x => x + x).join('')
    }
    const r = parseInt(hex.slice(0, 2), 16) / 255
    const g = parseInt(hex.slice(2, 4), 16) / 255
    const b = parseInt(hex.slice(4, 6), 16) / 255
    const a = hex.length === 8
        ? parseInt(hex.slice(6, 8), 16) / 255
        : 1
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h, s
    const l = (max + min) / 2
    if (max === min) {
        h = s = 0
    } else {
        const d = max - min
        s = l > 0.5
            ? d / (2 - max - min)
            : d / (max + min)

        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break
            case g: h = (b - r) / d + 2; break
            case b: h = (r - g) / d + 4; break
        }

        h *= 60
    }
    return {
        h: Math.round(h),
        s: Math.round(s * 100),
        l: Math.round(l * 100),
        a: Math.round(a * 100) / 100
    }
}

function update_view(){
    const hex = hslToHex(
    list[0].track_El.value,
    list[1].track_El.value,
    list[2].track_El.value,
    list[3].track_El.value)
    input.setAttribute('value', `${hex}`)
    col_preview.style.backgroundColor=hex
    list[0].track_El.style.background=`
    linear-gradient(
        to right,
        ${hslToHex(0, list[1].track_El.value, list[2].track_El.value)} 0%,
        ${hslToHex(72, list[1].track_El.value, list[2].track_El.value)} 20%,
        ${hslToHex(144, list[1].track_El.value, list[2].track_El.value)} 40%,
        ${hslToHex(216, list[1].track_El.value, list[2].track_El.value)} 60%,
        ${hslToHex(288, list[1].track_El.value, list[2].track_El.value)} 80%,
        ${hslToHex(0, list[1].track_El.value, list[2].track_El.value)} 100%
        )`
    list[1].track_El.style.background=`
    linear-gradient(
        to right,
        ${hslToHex(list[0].track_El.value,0 , list[2].track_El.value)} 0%,
        ${hslToHex(list[0].track_El.value,20 , list[2].track_El.value)} 20%,
        ${hslToHex(list[0].track_El.value,40 , list[2].track_El.value)} 40%,
        ${hslToHex(list[0].track_El.value,60 , list[2].track_El.value)} 60%,
        ${hslToHex(list[0].track_El.value,80 , list[2].track_El.value)} 80%,
        ${hslToHex(list[0].track_El.value,100 , list[2].track_El.value)} 100%
        )`
    list[2].track_El.style.background=`
    linear-gradient(
        to right,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 0)} 0%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 20)} 20%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 40)} 40%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 60)} 60%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 80)} 80%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, 100)} 100%
        )`
    list[3].track_El.style.background=`
    linear-gradient(
        to right,
        ${getComputedStyle(card1).backgroundColor} 0%,
        ${hslToHex(list[0].track_El.value, list[1].track_El.value, list[2].track_El.value)} 100%
        )`
    document.documentElement.style.setProperty('--thumb-col', hslToHex(list[0].track_El.value, list[1].track_El.value, list[2].track_El.value))
    const obj = hex_to_hsla(getComputedStyle(document.documentElement).getPropertyValue('--fg-color'))
    obj.a=Math.abs(1-list[3].track_El.value)
    const outl_hex=hslToHex(obj.h,obj.s,obj.l,obj.a)
    document.documentElement.style.setProperty('--outline-col', outl_hex)
    document.documentElement.style.setProperty('--opacity', `${list[3].track_El.value * 100}%`)
}
    
const list=[
    new slider('Hue', 0, 360, 1, 330),
    new slider('Saturation', 0, 100),
    new slider('Lightness', 0, 100),
    new slider('Alpha', 0, 1, 0.01, 1)
]

for (const el of list){
    sliders.append(el.html())
}

update_view()

localStorage.setItem('hex', input.value)
console.log(localStorage.getItem('hex'))


list.forEach((x)=>x.track_El.addEventListener('input',()=>{
    update_view()
}))

input.addEventListener('input',()=>{
    if (input.value[0]!=='#'){
        input.value=`#${input.value}`
    }
    for (let char of input.value.toUpperCase()){
        if (!['#','0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F'].includes(char)){
            input.value=localStorage.getItem('hex')
        }
    }
    const hsla = hex_to_hsla(input.value)
    list[0].track_El.value = hsla.h
    list[1].track_El.value = hsla.s
    list[2].track_El.value = hsla.l
    list[3].track_El.value = hsla.a
    list[0].outp_El.textContent = hsla.h
    list[1].outp_El.textContent = hsla.s
    list[2].outp_El.textContent = hsla.l
    list[3].outp_El.textContent = hsla.a
    localStorage.setItem('hex', input.value)
    update_view()
})

theme_switch.addEventListener('click',()=>{update_view()})
copy.addEventListener('click', async()=>{
    await navigator.clipboard.writeText(input.value.toUpperCase())
    copy.classList.add('copied')
    console.log('ok')
    setTimeout(()=>{
        copy.classList.remove('copied')
    }, 850)
})