import AdminViragokModel from "../Model/AdminViragokModel.js";
import AdminViragok from "../view/admin/AdminViragok.js";

export default class AdminViragokController {
    #modell;
    #view;
    #szuloElem;

    constructor(szuloElem) {
        this.#szuloElem = szuloElem;
        this.#modell = new AdminViragokModel();
        this.#view = new AdminViragok(this.#modell.getLista(), this.#szuloElem);
        window.addEventListener("torol", (event) => {
            this.torol(event.detail);
        });
    }

    torol(id) {
        this.#modell.torol(id);
        this.#szuloElem.innerHTML = "";
        this.#view = new AdminViragok(this.#modell.getLista(), this.#szuloElem);
    }

    frissit(id, ujAdatok) {
        this.#modell.frissit(id, ujAdatok);

        this.#szuloElem.innerHTML = "";
        this.#view = new AdminViragok(this.#modell.getLista(), this.#szuloElem);
    }

    hozzaad(virag) {
        this.#modell.hozzaad(virag);

        this.#szuloElem.innerHTML = "";
        this.#view = new AdminViragok(this.#modell.getLista(), this.#szuloElem);
    }
}