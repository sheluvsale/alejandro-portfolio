import type { ImageMetadata } from "astro";
import vitra from "../assets/web/vitra.jpg";
import holguin from "../assets/web/holguin.jpg";
import proconserh from "../assets/web/proconserh.jpg";
import blueMotors from "../assets/web/blue-motors.jpg";
import agrocopey from "../assets/web/agrocopey.jpg";
import krea from "../assets/web/krea.jpg";
import carMeet from "../assets/video/car-meet.jpg";
import ctown from "../assets/video/ctown.jpg";
import bravoSub from "../assets/video/bravo-sub.jpg";
import bravoGta from "../assets/video/bravo-gta.jpg";
import mrRays from "../assets/video/mr-rays.jpg";
import gabriel from "../assets/video/gabriel.jpg";
import vitraPage from "../assets/web/full/vitra.jpg";
import holguinPage from "../assets/web/full/holguin.jpg";
import proconserhPage from "../assets/web/full/proconserh.jpg";
import blueMotorsPage from "../assets/web/full/blue-motors.jpg";
import agrocopeyPage from "../assets/web/full/agrocopey.jpg";
import carMeetLoop from "../assets/video/car-meet.mp4";
import ctownLoop from "../assets/video/ctown.mp4";
import bravoSubLoop from "../assets/video/bravo-sub.mp4";
import bravoGtaLoop from "../assets/video/bravo-gta.mp4";
import mrRaysLoop from "../assets/video/mr-rays.mp4";
import gabrielLoop from "../assets/video/gabriel.mp4";

type Text = { en: string; es: string };

export interface Site {
  name: string;
  desc: Text;
  /** Leave out until there is a public address: the tile is then not a link. */
  url?: string;
  /** Leave out to show the name as a solid blue tile. */
  image?: ImageMetadata;
  /** Full-length capture, for sites that scroll inside their frame. */
  page?: ImageMetadata;
  ownBrand?: boolean;
}

export interface Reel {
  title: Text;
  desc: Text;
  /** Google Drive file id. The file must stay shared as "Anyone with the link". */
  driveId: string;
  cover: ImageMetadata;
  /** Four silent seconds, for previews. The full video stays on Drive. */
  loop: string;
}

export const sites: Site[] = [
  {
    name: "Holguin Tours",
    url: "https://holguintours.vercel.app/",
    image: holguin,
    page: holguinPage,
    desc: { en: "Travel agency in La Vega", es: "Agencia de viajes en La Vega" },
  },
  {
    name: "Proconserh",
    url: "https://proconserh.vercel.app/",
    image: proconserh,
    page: proconserhPage,
    desc: { en: "Construction company", es: "Empresa constructora" },
  },
  {
    name: "BlueMotors",
    url: "https://blue-motors-plum.vercel.app/",
    image: blueMotors,
    page: blueMotorsPage,
    desc: { en: "Motorcycle and scooter dealer in La Vega", es: "Agencia de motores y pasolas en La Vega" },
  },
  {
    name: "Agrocopey",
    url: "https://agrocopey.vercel.app/",
    image: agrocopey,
    page: agrocopeyPage,
    desc: { en: "Fresh farm produce", es: "Productos frescos del campo" },
  },
  {
    name: "Vitra Finance",
    url: "https://vitrafinance.com/",
    image: vitra,
    page: vitraPage,
    desc: { en: "Loans and financing", es: "Préstamos y financiamiento" },
  },
  {
    name: "Zion Web",
    url: "https://zionwebstudio.com/",
    desc: { en: "I'm a co-founder", es: "Soy cofundador" },
  },
  {
    name: "Krea Studio",
    url: "https://krea-studio.shop/es",
    image: krea,
    ownBrand: true,
    desc: { en: "Clothing brand", es: "Marca de ropa" },
  },
];

export const reels: Reel[] = [
  {
    title: { en: "C-Town Lancaster", es: "C-Town Lancaster" },
    desc: { en: "Christmas message for a supermarket", es: "Mensaje navideño para un supermercado" },
    driveId: "1vrVlcfOC_YWuR_e2SwAVVKdSTR3m1d81",
    cover: ctown,
    loop: ctownLoop,
  },
  {
    title: { en: "Car Meet Temibles", es: "Car Meet Temibles" },
    desc: { en: "Car event highlights", es: "Resumen de un evento de autos" },
    driveId: "1Xm5PGOzw8DTkxLgwI2PGudcMiVHfI916",
    cover: carMeet,
    loop: carMeetLoop,
  },
  {
    title: { en: "Bravo Norristown", es: "Bravo Norristown" },
    desc: { en: "A deli sub, made step by step", es: "Un sub del deli, paso a paso" },
    driveId: "1dSG7rkbwsQiYNPwjkKniZ-VnyKb6QV2C",
    cover: bravoSub,
    loop: bravoSubLoop,
  },
  {
    title: { en: "Mr. Ray's Auto Service", es: "Mr. Ray's Auto Service" },
    desc: { en: "Promo for an auto shop", es: "Promoción de un taller de autos" },
    driveId: "1Ym8jH6HRML5z520eD457kxiOS9HaoAJC",
    cover: mrRays,
    loop: mrRaysLoop,
  },
  {
    title: { en: "Gabriel", es: "Gabriel" },
    desc: { en: "Talking about credit and collections", es: "Hablando de crédito y colecciones" },
    driveId: "1wzQyJDFv2InzNxGt6M0x-vtxUgh8RHW0",
    cover: gabriel,
    loop: gabrielLoop,
  },
  {
    title: { en: "Bravo x GTA VI", es: "Bravo x GTA VI" },
    desc: { en: "Comedy sketch for a supermarket", es: "Sketch de humor para un supermercado" },
    driveId: "1YZRabMQKyZ1IW7kE3XYeSnQ0oFVOWMhi",
    cover: bravoGta,
    loop: bravoGtaLoop,
  },
];

export const tools =
  "HTML, CSS, JavaScript, TypeScript, Astro, Next.js, PHP, Python, C#, Flutter, MySQL, PostgreSQL, SQL Server";

export const contact = {
  email: "m.cr28@hotmail.com",
  instagram: "https://www.instagram.com/ale.cast_28/",
  github: "https://github.com/sheluvsale",
};
