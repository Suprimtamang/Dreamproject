import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "./style.css";
import { page } from "./page";
import { controls } from "./controls";
import { journey } from "./journey";

document.querySelector("#app")!.innerHTML = page;
controls();
journey();
