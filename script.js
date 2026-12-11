const sliders = document.getElementById('sliders')

class slider {
    constructor(label){
        this.label=label;
        this.output_id=`${label}-count`;
        this.track_id=`${label}-track`;
        this.track_El=null
    }
    html(){
        const title = document.createElement('h3')
        const output = document.createElement('h3')
        const range = document.createElement('input')
        const div = document.createElement('label')

        title.textContent=this.label
        title.setAttribute('id', this.label)

        output.setAttribute('id', this.output_id)
        output.textContent='0'

        range.setAttribute('type', 'range')
        range.setAttribute('oninput', `document.getElementById('${this.output_id}').textContent=this.value`)
        range.setAttribute('min', '-50')
        range.setAttribute('max', '50')
        range.setAttribute('value', '0')
        range.setAttribute('id', this.track_id)

        div.classList.add('slider')
        div.append(title, output, range)

        this.track_El=range
        return div
    }
}

const list=["Hue", "Saturation", 'Brightness']
const mapped = list.map((el)=>{
    const s = new slider(el)
    sliders.append(s.html())
    return s
    }
)
/** @type {HTMLInputElement | null} */
mapped.forEach((slider)=>slider.track_El.addEventListener('input', ()=>{
    console.log(slider.track_El.value)
}))