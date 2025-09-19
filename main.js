import { viragLista } from "./adat.js";
import AdminViragok from "./view/admin/AdminViragok.js";
import Viragok from "./view/public/Viragok.js";
import AdminViragokController from "./controller/AdminViragokController.js";
import ViragokController from "./controller/ViragokController.js";

document.getElementById("virag").addEventListener("click", () => {
    document.querySelector("article").innerHTML = ""
    new Viragok(viragLista, document.querySelector("article"))
})
document.getElementById("admin").addEventListener("click", () => {
    document.querySelector("article").innerHTML = ""
    new AdminViragok(viragLista, document.querySelector("article"))
})

window.addEventListener("kivalaszt", (event) => {
    console.log(event.detail)
})
window.addEventListener("torol", (event) => {
    console.log(event.detail)
})


new ViragokController();
document.getElementById("virag").addEventListener("click", () => {
    new ViragokController();
})


window.addEventListener("kivalaszt", (event) => {
    console.log(event.detail)
});


document.getElementById("admin").addEventListener("click", () => {
    document.querySelector("article").innerHTML = "";
    new AdminViragokController(document.querySelector("article"));
});