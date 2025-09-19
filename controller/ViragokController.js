import Viragok from "../view/public/Viragok.js";
import ViragokModel from "../Model/ViragokModel.js";

export default class ViragokController {
    #viragokLista = [];
    #viragokModel = {};
    #szuloElem ;
    constructor() {
        this.#viragokModel = new ViragokModel();
        this.#viragokLista = this.#viragokModel.getLista();
        this.#szuloElem = document.querySelector("article");
        this.#szuloElem.innerHTML = "";
        new Viragok(this.#viragokLista, this.#szuloElem);
        this.esemenykezelo();
    }


    esemenykezelo() {
        window.addEventListener("kivalaszt", (event) => {
            console.log(event.detail);
        });
    }
}