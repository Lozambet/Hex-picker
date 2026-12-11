const sliders = document.getElementById('sliders')

class slider {
    constructor(label, min, max, step=1){
        this.label=label;
        this.output_id=`${label}-count`;
        this.track_id=`${label}-track`;
        this.track_El=null
        this.min=min
        this.max=max
        this.step=step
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
        range.setAttribute('min', `${this.min}`)
        range.setAttribute('max', `${this.max}`)
        range.setAttribute('step', `${this.step}`)
        range.setAttribute('value', `${(this.max+this.min)/2}`)
        range.setAttribute('id', this.track_id)

        div.classList.add('slider')
        div.append(title, output, range)

        this.track_El=range
        return div
    }
}

sliders.append(new slider('Hue', 0, 360).html())
sliders.append(new slider('Saturation', -50, 50).html())
sliders.append(new slider('Brightness', 0, 100).html())
sliders.append(new slider('Alpha', 0, 1, 0.01).html())

// sliders.forEach((slider)=>slider.track_El.addEventListener('input', ()=>{
//     console.log(slider.track_El.value)
// }))