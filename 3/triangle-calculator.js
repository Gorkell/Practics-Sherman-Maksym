const template = document.createElement("template");
template.innerHTML = `
  <style>
    .box {
      border: 1px solid #ccc;
      padding: 15px;
      width: 250px;
      border-radius: 8px;
      font-family: Arial, sans-serif;
    }
    input {
      width: 100%;
      padding: 6px;
      margin: 5px 0;
    }
    button {
      width: 100%;
      padding: 8px;
      margin-top: 10px;
      cursor: pointer;
    }
    .result {
      margin-top: 10px;
      font-weight: bold;
    }
  </style>

  <div class="box">
    <label>Катет a:</label>
    <input id="a" type="number" min="0" step="0.1">

    <label>Катет b:</label>
    <input id="b" type="number" min="0" step="0.1">

    <button id="calc">Обчислити</button>

    <div class="result">
      <div>Гіпотенуза: <span id="hyp">—</span></div>
      <div>Площа: <span id="area">—</span></div>
    </div>
  </div>
`;

class TriangleCalculator extends HTMLElement {
  aInput = null;
  bInput = null;
  hypSpan = null;
  areaSpan = null;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });
    shadow.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.aInput = this.shadowRoot.querySelector("#a");
    this.bInput = this.shadowRoot.querySelector("#b");
    this.hypSpan = this.shadowRoot.querySelector("#hyp");
    this.areaSpan = this.shadowRoot.querySelector("#area");

    const btn = this.shadowRoot.querySelector("#calc");
    btn?.addEventListener("click", () => this.calculate());
  }

  calculate() {
    const a = Number(this.aInput?.value);
    const b = Number(this.bInput?.value);

    if (a <= 0 || b <= 0) {
      alert("Введіть додатні числа!");
      return;
    }

    const hyp = Math.sqrt(a * a + b * b);
    const area = (a * b) / 2;

    if (this.hypSpan) this.hypSpan.textContent = hyp.toFixed(2);
    if (this.areaSpan) this.areaSpan.textContent = area.toFixed(2);
  }
}

customElements.define("triangle-calculator", TriangleCalculator);
