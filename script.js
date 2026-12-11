const sliders = document.getElementById('sliders')
const input = document.getElementById('input')
const col_preview = document.getElementById('col-preview')

class slider {
    constructor(label, min, max, step=1, start_value){
        this.label=label;
        this.output_id=`${label}-count`;
        this.track_id=`${label}-track`;
        this.track_El=null
        this.min=min
        this.max=max
        this.step=step
        this.start_value=start_value ?? (max+min)/2
    }
    html(){
        const title = document.createElement('h3')
        const output = document.createElement('h3')
        const range = document.createElement('input')
        const div = document.createElement('label')

        title.textContent=this.label
        title.setAttribute('id', this.label)

        output.setAttribute('id', this.output_id)
        
        output.textContent=`${this.start_value}`
        range.setAttribute('type', 'range')
        range.setAttribute('oninput', `document.getElementById('${this.output_id}').textContent=this.value`)
        range.setAttribute('min', `${this.min}`)
        range.setAttribute('max', `${this.max}`)
        range.setAttribute('step', `${this.step}`)
        range.setAttribute('value', `${this.start_value}`)
        range.setAttribute('id', this.track_id)

        div.classList.add('slider')
        div.append(title, output, range)

        this.track_El=range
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

const list=[
    new slider('Hue', 0, 360, 1, 330),
    new slider('Saturation', 0, 100),
    new slider('Lightness', 0, 100),
    new slider('Alpha', 0, 1, 0.01, 1)
]

for (const el of list){
    sliders.append(el.html())
}

const hex = hslToHex(
        list[0].track_El.value,
        list[1].track_El.value,
        list[2].track_El.value,
        list[3].track_El.value)

input.setAttribute('value', `${hex}`)
col_preview.style.backgroundColor=hex
list.forEach((x)=>x.track_El.addEventListener('input',()=>{
    const hex = hslToHex(
        list[0].track_El.value,
        list[1].track_El.value,
        list[2].track_El.value,
        list[3].track_El.value)
    input.setAttribute('value', `${hex}`)
    col_preview.style.backgroundColor=hex
}))