/* empty css                                 */
import { c as createComponent, r as renderTemplate, m as maybeRenderHead, f as addAttribute, a as renderComponent, e as renderTransition, b as createAstro, g as renderScript } from '../chunks/astro/server_B_cVcOQe.mjs';
import 'kleur/colors';
import { i as imagenProducto, o as ordenarProductos, g as getCollection, $ as $$Layout } from '../chunks/Layout_n8WYOa9Q.mjs';
import { $ as $$Image } from '../chunks/_astro_assets_CYEMhDJ8.mjs';
import { jsx, jsxs } from 'react/jsx-runtime';
import { useState } from 'react';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$ProductCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProductCard;
  const { product } = Astro2.props;
  const { id } = product;
  const { title, description, mainImg } = product.data;
  return renderTemplate`${maybeRenderHead()}<div class="max-w-72 group overflow-hidden relative"> <div class="overflow-hidden"> <a class="cursor-pointer"${addAttribute(`/product/${id}`, "href")}> ${renderComponent($$result, "Image", $$Image, { "src": imagenProducto(mainImg), "alt": `Imagen ${title}`, "widths": [300, 600], "sizes": "(min-width: 768px) 18rem, 90vw", "class": "w-full hover:scale-110 duration-300", "data-astro-transition-scope": renderTransition($$result, "dvtijrkl", "", `img-${title}`) })} </a> </div> <div class="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black/70 via-black/70 md:opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-3"> <div class="flex flex-col w-full text-white"> <p class=" text-xl font-semibold">${title}</p> <a${addAttribute(`/product/${id}`, "href")} class="mt-auto w-full"> <button class=" text-lg hover:text-gray-300 duration-200">
Ver más
</button> </a> </div> </div> </div> <!-- <div class="flex flex-col gap-3 p-3 bg-white shadow-xl max-w-80">
   <Image
      src={\`/img/main/\${mainImg}\`}
      alt={\`Imagen \${title}\`}
      width={300}
      height={300}
      class="rounded-md w-full max-w-64 mx-auto"
   />
   <div class="p-3">
      <h4 class="text-lg font-semibold uppercase text-gray-800">
         {title}
      </h4>
      <p>{description}</p>
   </div>
   <a href={\`/product/\${id}\`} class="mt-auto">
      <button class="bg-green-900 text-green-200 px-4 py-2 rounded hover:bg-green-800 duration-200 p-3 w-full  mt-2 font-bold text-lg">
         Ver más
      </button>
   </a>
</div> -->`;
}, "/home/user/ecorganico/src/components/Products/ProductCard.astro", "self");

const $$Products = createComponent(async ($$result, $$props, $$slots) => {
  const products = ordenarProductos(await getCollection("products"));
  return renderTemplate`${maybeRenderHead()}<section class="flex flex-col w-full justify-around gap-10"> <div class="py-14"> <div class="mx-auto space-y-5 mb-12"> <h2 class="text-6xl uppercase font-bold text-gray-800 text-center">
DiatomiD
</h2> <p class="mx-5 md:text-lg prose text-gray-800 text-center md:mx-auto"> <strong class="text-green-600">Diatomid</strong> es un
                  producto natural elaborado a partir de tierra de diatomeas,
                  compuesto por los restos fosilizados de algas unicelulares
                  llamadas diatomeas. Este mineral se utiliza principalmente
                  como${" "} <strong class="text-green-800">insecticida ecológico</strong>${" "}
y${" "}<strong class="text-green-800">fertilizante natural</strong>.
                  Al ser un producto natural y no tóxico, Diatomid es${" "} <strong class="text-green-600">seguro</strong> para${" "} <strong class="text-green-600">
humanos, animales y plantas
</strong>
. Sin embargo, es importante seguir las instrucciones de uso
                  proporcionadas por el fabricante para garantizar su eficacia y
                  seguridad.
</p> </div> <div class="flex flex-wrap gap-2 mx-auto justify-center w-4/5"> <div class="flex flex-wrap justify-center gap-2"> ${products.filter(
    (product) => product.data.supplier === "DiatomiD" && product
  ).map((product) => renderTemplate`${renderComponent($$result, "ProductCard", $$ProductCard, { "product": product })}`)} </div> </div> </div> <!-- <div class="py-14 bg-white">
            <div class="w-full mx-auto space-y-5 mb-12">
               <h2 class="text-6xl uppercase font-bold text-gray-800 text-center">
                  Nutrigea
               </h2>
               <p class="mx-5 md:text-lg prose text-gray-800 text-center md:mx-auto">
                  Nutrigea es un{" "}
                  <strong class="text-green-600">fertilizante ecológico</strong>{" "}
                  diseñado para mejorar el equilibrio natural del suelo y
                  promover un
                  <strong class="text-green-800">
                     crecimiento sostenible y saludable en los cultivos
                  </strong>
                  . Este producto es el resultado de un profundo compromiso con
                  la agricultura responsable, que busca respetar y preservar el
                  medio ambiente mientras optimiza la productividad agrícola. Al
                  utilizar componentes derivados de fuentes sostenibles, este
                  fertilizante no solo alimenta a las plantas, sino que también{" "}
                  <strong class="text-green-600">
                     fortalece la salud del ecosistema agrícola
                  </strong>
                  , incluyendo el suelo, el agua y la biodiversidad circundante.
               </p>
            </div>
            <div class="flex flex-wrap gap-2 mx-auto justify-center w-4/5">
               <ProductsList client:load>
                  <div class="flex flex-wrap gap-2 justify-center">
                     {products
                        .filter(
                           (product) =>
                              product.data.supplier === "Nutrigea" && product
                        )
                        .map((product) => (
                           <ProductCard product={product} />
                        ))}
                  </div>
               </ProductsList>
            </div>
         </div> --> </section>`;
}, "/home/user/ecorganico/src/components/Products/Products.astro", void 0);

const $$ProductsSection = createComponent(async ($$result, $$props, $$slots) => {
  const products = await getCollection("products");
  return renderTemplate`${maybeRenderHead()}<section id="productos" class="scroll-mt-[5rem]"> ${renderComponent($$result, "Products", $$Products, { "products": products })} </section>`;
}, "/home/user/ecorganico/src/components/ProductsSection.astro", void 0);

const foto = new Proxy({"src":"/_astro/us.DOp2e4Q1.jpg","width":3000,"height":2000,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/ecorganico/src/assets/img/us.jpg";
							}
							
							return target[name];
						}
					});

const $$Nosotros = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section id="nosotros" class="bg-green-100 p-10 md:p-20 scroll-mt-[5rem]"> <h2 class="text-center text-5xl uppercase font-bold mb-10 text-green-950">
¿Quiénes Somos?
</h2> <div class="flex flex-col 2xl:flex-row w-full gap-10 justify-between md:w-2/3 mx-auto md:gap-20 items-center text-green-900"> <div class="space-y-5 text-xl"> <p class="text-lg md:text-xl prose text-green-900 whitespace-pre-line">
Somos una empresa familiar dedicada a la <span class="font-semibold">distribución</span> de
            fertilizantes e insecticidas <span class="font-semibold">orgánicos</span>. Trabajamos para promover prácticas agrícolas sostenibles, ofreciendo soluciones naturales que cuidan el medio ambiente y la salud de las personas. 
            Con un compromiso firme hacia la calidad y la confianza, nos esforzamos por brindar un servicio cercano y eficiente, ayudando a construir un futuro más verde y equilibrado.
</p> <div class="space-y-2 flex justify-around"> ${renderComponent($$result, "Image", $$Image, { "src": "/svg/Plant.svg", "alt": "", "width": 300, "height": 300, "class": "mr-3 w-20" })} ${renderComponent($$result, "Image", $$Image, { "src": "/svg/Truck.svg", "alt": "", "width": 300, "height": 300, "class": "mr-3 w-20" })} ${renderComponent($$result, "Image", $$Image, { "src": "/svg/People.svg", "alt": "", "width": 300, "height": 300, "class": "mr-3 w-20" })} </div> </div> ${renderComponent($$result, "Image", $$Image, { "src": foto, "alt": "Trabajo en el campo, entre cultivos", "widths": [400, 512, 800], "sizes": "(min-width: 768px) 32rem, 90vw", "class": "w-[32rem] rounded-md" })} </div> </section>`;
}, "/home/user/ecorganico/src/components/Nosotros.astro", void 0);

const $$Contacto = createComponent(($$result, $$props, $$slots) => {
  const phoneNumber = "+5491159606813";
  const email = "ecorganico.distribuidora@gmail.com";
  const defaultMessage = encodeURIComponent("Hola! Me gustar\xEDa recibir m\xE1s informaci\xF3n sobre sus productos.");
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;
  return renderTemplate`${maybeRenderHead()}<section id="contacto" class="bg-gray-50 py-16 scroll-mt-[5rem]"> <div class="container mx-auto px-6 lg:px-20"> <div class="text-center mb-12"> <h2 class="text-5xl font-bold text-gray-800">Contactanos</h2> <p class="text-gray-700 mt-4 text-lg"> <span class="text-green-700 font-semibold">¿Tenés alguna consulta?</span> Estamos acá para ayudarte con cualquier duda sobre nuestros productos orgánicos.
</p> </div> <div class="grid grid-cols-1 lg:grid-cols-2 gap-8"> <div class="bg-white p-8 shadow-xl rounded-lg"> <h3 class="text-3xl font-bold text-gray-800 mb-4">Información de Contacto</h3> <p class="text-gray-600 mb-6 ">
Comunicate con nosotros mediante los siguientes canales. Te responderemos a la brevedad.
</p> <div class="space-y-4 text-lg"> <p class="flex flex-wrap items-center gap-2 text-gray-700"> ${renderComponent($$result, "Image", $$Image, { "src": "/svg/Mail.svg", "alt": "", "width": 300, "height": 300, "class": "w-8" })} <strong class="mr-1">Email:</strong> <a${addAttribute(`mailto:${email}`, "href")} class="break-all hover:text-green-700">${email}</a> </p> <p class="flex items-center gap-2 text-gray-700"> ${renderComponent($$result, "Image", $$Image, { "src": "/svg/Phone.svg", "alt": "", "width": 300, "height": 300, "class": "w-8" })} <strong class="mr-1">Teléfono:</strong> <a${addAttribute(`tel:${phoneNumber}`, "href")} class="hover:text-green-700">+54 9 11 5960-6813</a> </p> <a${addAttribute(whatsappLink, "href")} target="_blank" rel="noopener noreferrer" class="flex justify-center items-center gap-2 w-full text-lg bg-green-200 text-green-900 px-4 py-2 rounded hover:bg-green-300 duration-200 mt-auto"> <img src="/svg/Wpp.svg" alt="" class="w-8" loading="lazy">
WhatsApp
</a> </div> </div> <div class="bg-white p-8 shadow-xl rounded-lg"> <h3 class="text-3xl font-bold text-gray-800 mb-4">Enviános un mensaje</h3> <form data-contacto> <div class="mb-4 text-lg"> <label for="nombre" class="block text-gray-700">Nombre</label> <input type="text" id="nombre" name="nombre" required autocomplete="name" placeholder="Tu nombre" class="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"> </div> <div class="mb-4 text-lg"> <label for="email" class="block text-gray-700">Email <span class="text-gray-500 text-base">(opcional)</span></label> <input type="email" id="email" name="email" autocomplete="email" placeholder="Tu correo electrónico" class="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"> </div> <div class="mb-4 text-lg"> <label for="mensaje" class="block text-gray-700">Mensaje</label> <textarea id="mensaje" name="mensaje" rows="4" required placeholder="Escribí tu mensaje acá..." class="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[80px] max-h-[100px]"></textarea> </div> <div class="flex flex-col sm:flex-row gap-3"> <button type="submit" value="whatsapp" class="w-full text-lg bg-green-200 text-green-900 px-4 py-2 rounded hover:bg-green-300 duration-200">
Enviar por WhatsApp
</button> <button type="submit" value="email" class="w-full text-lg border border-green-700 text-green-900 px-4 py-2 rounded hover:bg-green-100 duration-200">
Enviar por email
</button> </div> </form> </div> </div> </div> </section> ${renderScript($$result, "/home/user/ecorganico/src/components/Contacto.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/ecorganico/src/components/Contacto.astro", void 0);

function Header() {
  const phoneNumber = "+5491159606813";
  const defaultMessage = encodeURIComponent(
    "Hola! Me gustaría recibir más información sobre sus productos."
  );
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;
  const [openNav, setOpenNav] = useState(false);
  return /* @__PURE__ */ jsx("header", { className: "bg-white shadow-md fixed top-0 w-full z-50", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto flex flex-col md:flex-row justify-between md:justify-around items-center py-4 px-6", children: /* @__PURE__ */ jsxs("nav", { className: "flex flex-col gap-5 md:flex-row justify-between md:items-center w-full", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
      /* @__PURE__ */ jsxs("a", { href: "/", className: "text-2xl font-bold text-green-600", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/LogoTexto.png",
            alt: "Logo Ecorganico",
            className: "w-44 hidden md:block",
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/Logo.png",
            alt: "Logo Ecorganico",
            className: "w-14 md:hidden",
            loading: "lazy"
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "md:hidden",
          "aria-label": openNav ? "Cerrar menú" : "Abrir menú",
          "aria-expanded": openNav,
          onClick: () => setOpenNav(!openNav),
          children: /* @__PURE__ */ jsx("img", { src: "/svg/Menu.svg", alt: "", className: "w-8" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: `${openNav ? "max-h-screen opacity-100" : "max-h-0 opacity-0"} transition-all duration-500 ease-in-out overflow-hidden md:overflow-visible md:max-h-none md:opacity-100 md:flex md:gap-10 md:items-center w-full justify-center text-xl`,
        children: [
          /* @__PURE__ */ jsxs("ul", { className: "flex flex-col gap-3 md:flex-row md:gap-10 md:text-lg text-gray-700 mb-5 md:mb-0", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#inicio",
                className: "hover:text-green-500 duration-200",
                children: "Inicio"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#nosotros",
                className: "hover:text-green-500 duration-200",
                children: "Nosotros"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#productos",
                className: "hover:text-green-500 duration-200",
                children: "Productos"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              "a",
              {
                href: "#contacto",
                className: "hover:text-green-500 duration-200",
                children: "Contacto"
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: whatsappLink,
              target: "_blank",
              className: "bg-green-200 md:hidden justify-center text-green-900 px-4 md:px-10 py-2 rounded hover:bg-green-300 duration-200 flex gap-2 items-center",
              children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "/svg/Wpp.svg",
                    alt: "",
                    className: "w-8"
                  }
                ),
                "WhatsApp"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      "a",
      {
        href: whatsappLink,
        target: "_blank",
        className: "bg-green-200 hidden md:flex text-green-900 px-4 md:px-10 py-2 rounded hover:bg-green-300 duration-200 gap-2 items-center justify-center",
        children: [
          /* @__PURE__ */ jsx("img", { src: "/svg/Wpp.svg", alt: "", className: "w-8" }),
          "WhatsApp"
        ]
      }
    )
  ] }) }) });
}

const hero = new Proxy({"src":"/_astro/hero-img.CJqlgv-b.jpg","width":1999,"height":1333,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/ecorganico/src/assets/img/hero-img.jpg";
							}
							
							return target[name];
						}
					});

const tractor = new Proxy({"src":"/_astro/truckField.BTO57sgv.jpg","width":1920,"height":1080,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/ecorganico/src/assets/img/truckField.jpg";
							}
							
							return target[name];
						}
					});

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Fertilizantes e insecticidas org\xE1nicos", "description": "Productos org\xE1nicos DiatomiD: tierra de diatomeas como insecticida, fertilizante, sanidad animal y absorbente industrial. Escribinos por WhatsApp." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", Header, { "client:load": true, "client:component-hydration": "load", "client:component-path": "/home/user/ecorganico/src/components/Header.tsx", "client:component-export": "default" })} ${maybeRenderHead()}<section id="inicio" class="h-screen flex items-center relative"> ${renderComponent($$result2, "Image", $$Image, { "src": hero, "alt": "Campo de cultivo al atardecer", "widths": [640, 1024, 1600, 2400], "sizes": "100vw", "loading": "eager", "fetchpriority": "high", "class": "absolute inset-0 w-full h-full object-cover" })} <div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40"> <div class="container mx-auto text-center text-white px-6"> <h1 class="text-4xl md:text-6xl font-bold mb-4">
Fertilizantes e Insecticidas Orgánicos
</h1> <p class="text-lg md:text-2xl mb-8">
Soluciones 100% naturales para un mundo mejor.
</p> <a href="#productos" class="bg-green-200 text-green-900 px-6 py-3 rounded-md text-lg font-semibold hover:bg-green-300 duration-200">Conocé Nuestros Productos</a> </div> </div> </section> ${renderComponent($$result2, "Nosotros", $$Nosotros, {})} <div class="relative h-72"> ${renderComponent($$result2, "Image", $$Image, { "src": tractor, "alt": "Tractor trabajando en el campo", "widths": [640, 1024, 1600, 2400], "sizes": "100vw", "class": "absolute inset-0 w-full h-full object-cover" })} <div class="absolute inset-0 bg-black bg-opacity-50"></div> </div> ${renderComponent($$result2, "ProductsSection", $$ProductsSection, {})} <div class="bg-green-800 bg-cover h-16"></div> ${renderComponent($$result2, "Contacto", $$Contacto, {})} ` })}`;
}, "/home/user/ecorganico/src/pages/index.astro", void 0);

const $$file = "/home/user/ecorganico/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
   __proto__: null,
   default: $$Index,
   file: $$file,
   url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
