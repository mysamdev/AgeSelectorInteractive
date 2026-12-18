import { styles } from './styles.js';
import { createAvatar } from './avatar.js';

const MIN = 2;
const MAX = 22;
const clamp = (n) => Math.min(MAX, Math.max(MIN, Math.round(Number(n))));
const fa = (n) => String(n).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const phase = (age) => age <= 5 ? 'اوایل کودکی' : age === 6 ? 'آمادگی مدرسه' : age <= 12 ? 'کودکی میانی' : age <= 15 ? 'اوایل نوجوانی' : age <= 18 ? 'نوجوانی' : 'جوانی';
const validGender = (value) => value === 'girl' ? 'girl' : 'boy';

/**
 * <age-selector-interactive age="10" gender="girl"></age-selector-interactive>
 * Isolated Shadow DOM: supports multiple instances without global CSS/state.
 * CSS custom properties: --asi-bg, --asi-surface, --asi-accent,
 * --asi-text, --asi-muted.
 * CustomEvent: agechange {detail:{age,gender,phase}, bubbles:true, composed:true}
 */
export class AgeSelectorInteractive extends HTMLElement {
  static get observedAttributes() { return ['age', 'gender']; }

  #age = 10;
  #gender = 'boy';
  #abort = null;
  #scrollLock = false;
  #scrollTimer = null;
  #ready = false;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  connectedCallback() {
    if (this.#ready) return;
    this.#age = this.#parseAge(this.getAttribute('age'), 10);
    this.#gender = validGender(this.getAttribute('gender'));
    this.#render();
    this.#bind();
    this.#ready = true;
    this.#update(false);
  }
  disconnectedCallback() {
    this.#abort?.abort();
    this.#abort = null;
    clearTimeout(this.#scrollTimer);
    this.#ready = false;
    this.#scrollLock = false;
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this.#ready) return;
    if (name === 'age') this.#setAge(this.#parseAge(newValue, 10), false);
    if (name === 'gender') this.#setGender(newValue, false);
  }
  #parseAge(value, fallback) {
    if (value === null || value === '' || !Number.isFinite(Number(value))) return fallback;
    return clamp(value);
  }
  get age() { return this.#age; }
  set age(value) { this.#setAge(this.#parseAge(value, this.#age)); }
  get gender() { return this.#gender; }
  set gender(value) { this.#setGender(value); }
  setAge(value) { this.age = value; }
  setGender(value) { this.gender = value; }
  get version() { return '1.7.1'; }
  getValue() { return { age: this.#age, gender: this.#gender, phase: phase(this.#age) }; }
  #setAge(value, emit = true) {
    const next = this.#parseAge(value, this.#age);
    if (next === this.#age) return;
    this.#age = next;
    this.setAttribute('age', String(next));
    this.#update(emit);
  }
  #setGender(value, emit = true) {
    const next = validGender(value);
    if (next === this.#gender) return;
    this.#gender = next;
    this.setAttribute('gender', next);
    this.#update(emit);
  }
  #render() {
    const wheel = Array.from({ length: MAX - MIN + 1 }, (_, i) => MAX - i)
      .map(age => '<button class="age" type="button" role="option" data-age="' + age + '" aria-selected="false">' + fa(age) + '</button>')
      .join('');
    this.shadowRoot.innerHTML = '<style>' + styles + '</style>'
      + '<section class="panel" lang="fa" dir="rtl">'
      + '<div class="heading"><div><h2 part="heading">✨ انتخاب سن</h2><p>سن را از پایین به بالا تغییر بده تا کاراکتر رشد کند.</p></div>'
      + '<div class="gender" role="group" aria-label="انتخاب کاراکتر">'
      + '<button type="button" data-gender="boy" aria-pressed="false">👦 پسر</button>'
      + '<button type="button" data-gender="girl" aria-pressed="false">👧 دختر</button></div></div>'
      + '<div class="stage"><div class="scene" part="scene"><div class="orbit" aria-hidden="true"></div>'
      + '<div class="person" part="person" role="img"></div>'
      + '<div class="caption">اندازه کاراکتر نمایشی است</div></div>'
      + '<div class="wheel" part="wheel"><div class="label">سن (سال)</div>'
      + '<div class="ages" role="listbox" aria-label="انتخاب سن از ۲ تا ۲۲ سال" tabindex="0">' + wheel + '</div>'
      + '<div class="buttons"><button type="button" data-action="up" aria-label="افزایش سن">↑</button>'
      + '<button type="button" data-action="down" aria-label="کاهش سن">↓</button></div></div></div>'
      + '<div class="summary" part="summary" aria-live="polite"><strong class="selected-age"></strong><span class="phase"></span></div></section>';
  }
  #bind() {
    this.#abort = new AbortController();
    const opts = { signal: this.#abort.signal };
    const root = this.shadowRoot;
    root.querySelectorAll('[data-gender]').forEach(button => button.addEventListener('click', () => this.gender = button.dataset.gender, opts));
    root.querySelectorAll('[data-age]').forEach(button => button.addEventListener('click', () => this.age = Number(button.dataset.age), opts));
    root.querySelector('[data-action=up]').addEventListener('click', () => this.age += 1, opts);
    root.querySelector('[data-action=down]').addEventListener('click', () => this.age -= 1, opts);
    const list = root.querySelector('.ages');
    list.addEventListener('keydown', (event) => {
      const keys = { ArrowUp: this.age + 1, ArrowDown: this.age - 1, Home: MAX, End: MIN, PageUp: this.age + 5, PageDown: this.age - 5 };
      if (Object.hasOwn(keys, event.key)) {
        event.preventDefault();
        this.age = keys[event.key];
      }
    }, opts);
    let drag = null, suppressClick = false;
    list.addEventListener('pointerdown', e => { if(e.pointerType !== 'mouse' || e.button !== 0) return; drag = {y:e.clientY, age:this.age, id:e.pointerId}; suppressClick=false; }, opts);
    list.addEventListener('pointermove', e => { if(!drag || drag.id!==e.pointerId) return; if(!(e.buttons & 1)){drag=null;return;} const dy=drag.y-e.clientY; if(Math.abs(dy)>5){suppressClick=true;list.classList.add('dragging');list.setPointerCapture(e.pointerId);this.age=drag.age+Math.round(dy/22);e.preventDefault();} }, opts);
    const finish=()=>{drag=null;list.classList.remove('dragging');};
    list.addEventListener('pointerup',finish,opts);
    list.addEventListener('pointercancel',finish,opts);
    list.addEventListener('lostpointercapture',finish,opts);
    list.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false;}},{capture:true,signal:this.#abort.signal});
    let wheelDelta = 0;
    list.addEventListener('wheel', (event) => {
      event.preventDefault();
      wheelDelta += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? list.clientHeight : 1);
      if (Math.abs(wheelDelta) >= 25) {
        const steps = Math.min(3, Math.floor(Math.abs(wheelDelta)/25));
        this.age += wheelDelta < 0 ? steps : -steps;
        wheelDelta = 0;
      }
    }, { passive: false, signal: this.#abort.signal });
    list.addEventListener('scroll', () => {
      if (this.#scrollLock) return;
      clearTimeout(this.#scrollTimer);
      this.#scrollTimer = setTimeout(() => {
        if (!this.isConnected || this.#scrollLock) return;
        const center = list.scrollTop + list.clientHeight / 2;
        let closest, distance = Infinity;
        list.querySelectorAll('[data-age]').forEach(button => {
          const delta = Math.abs(button.offsetTop + button.offsetHeight / 2 - center);
          if (delta < distance) { distance = delta; closest = button; }
        });
        if (closest) this.#setAge(Number(closest.dataset.age));
      }, 100);
    }, opts);
  }
  #update(emit) {
    if (!this.#ready) return;
    const root = this.shadowRoot;
    const person = root.querySelector('.person');
    if (person.dataset.gender !== this.#gender || person.dataset.stage !== String(this.#age <= 6)) { person.innerHTML = createAvatar(this.#gender, this.#age); person.dataset.gender = this.#gender; person.dataset.stage = String(this.#age <= 6); }
    person.style.setProperty('--asi-scale', String(0.40 + (this.#age - MIN) / (MAX - MIN) * 0.60));
    person.setAttribute('aria-label', 'کاراکتر ' + (this.#gender === 'girl' ? 'دختر' : 'پسر') + ' ' + fa(this.#age) + ' ساله');
    root.querySelector('.selected-age').textContent = fa(this.#age) + ' سال';
    root.querySelector('.phase').textContent = phase(this.#age);
    root.querySelectorAll('[data-gender]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.gender === this.#gender)));
    root.querySelectorAll('[data-age]').forEach(button => {
      const active = Number(button.dataset.age) === this.#age;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    const list = root.querySelector('.ages');
    const target = list.querySelector('[data-age="' + this.#age + '"]');
    this.#scrollLock = true;
    const top = target.offsetTop - (list.clientHeight - target.offsetHeight) / 2;
    list.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    clearTimeout(this.#scrollTimer);
    this.#scrollTimer = setTimeout(() => { this.#scrollLock = false; }, 750);
    if (emit) this.dispatchEvent(new CustomEvent('agechange', {
      detail: this.getValue(), bubbles: true, composed: true
    }));
  }
}
if (!customElements.get('age-selector-interactive')) {
  customElements.define('age-selector-interactive', AgeSelectorInteractive);
}
export default AgeSelectorInteractive;
