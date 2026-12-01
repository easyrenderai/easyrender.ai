import {
  Armchair,
  Box,
  CalendarClock,
  Image,
  Images,
  Layers,
  Ruler,
  ShoppingBasket,
  Tag as TagIcon,
  Truck,
  Wrench,
} from 'lucide-react';
import { defineDiagram, FlowArrow, Heading, Node } from './kit';

// Guide: furniture-product-page-best-practices.

/** What sits in the gallery, what sits next to the basket button, and what goes further down. */
export const furniturePageLayout = defineDiagram(
  {
    en: {
      gallery: 'Gallery',
      galleryItems: [
        { title: 'Lead photo of the selected finish', note: 'Changes when the finish changes' },
        { title: 'Front, three-quarter, side, back', note: 'One view per job, same light' },
        { title: 'Dimensions image', note: 'Each measurement drawn where it is taken' },
        { title: 'Finish close-up and a room shot', note: 'Material, then the piece in use' },
        { title: '3D view and AR', note: 'Shape and construction from every side' },
      ],
      buy: 'Next to the basket button',
      buyItems: [
        { title: 'Name and selected finish', note: 'Material and colour in words' },
        { title: 'Price with delivery', note: 'Or the delivery cost one line below' },
        { title: 'Width, depth, height', note: 'In one line, with the unit' },
        { title: 'Delivery estimate and method', note: 'Kerbside, room of choice, assembly' },
      ],
      below: 'Below the fold',
      belowItems: [
        { title: 'Full specification', note: 'Seat height, clearances, boxes, weight' },
        { title: 'Assembly and care', note: 'Tools, time, cleaning' },
        { title: 'Returns', note: 'Window, collection, who pays' },
      ],
    },
    es: {
      gallery: 'Galería',
      galleryItems: [
        { title: 'Foto principal del acabado elegido', note: 'Cambia al cambiar el acabado' },
        { title: 'Frente, tres cuartos, lateral, trasera', note: 'Una vista por tarea, misma luz' },
        { title: 'Imagen de medidas', note: 'Cada medida dibujada donde se toma' },
        {
          title: 'Detalle del acabado y foto en casa',
          note: 'El material y luego la pieza en uso',
        },
        { title: 'Vista 3D y RA', note: 'Forma y construcción por todos los lados' },
      ],
      buy: 'Junto al botón de compra',
      buyItems: [
        { title: 'Nombre y acabado elegido', note: 'Material y color con palabras' },
        { title: 'Precio con envío', note: 'O el coste de envío en la línea siguiente' },
        { title: 'Ancho, fondo, alto', note: 'En una línea, con la unidad' },
        {
          title: 'Plazo y tipo de entrega',
          note: 'A pie de calle, en la estancia, con montaje',
        },
      ],
      below: 'Más abajo',
      belowItems: [
        { title: 'Ficha técnica completa', note: 'Altura de asiento, holguras, bultos, peso' },
        { title: 'Montaje y cuidados', note: 'Herramientas, tiempo, limpieza' },
        { title: 'Devoluciones', note: 'Plazo, recogida, quién paga' },
      ],
    },
  },
  function FurniturePageLayout({ t }) {
    const galleryIcons = [Image, Images, Ruler, Layers, Box];
    const buyIcons = [TagIcon, ShoppingBasket, Ruler, Truck];
    const belowIcons = [Ruler, Wrench, CalendarClock];
    return (
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-md border p-3">
            <Heading>{t.gallery}</Heading>
            {t.galleryItems.map((item, index) => (
              <Node
                key={item.title}
                icon={galleryIcons[index]}
                title={item.title}
                note={item.note}
              />
            ))}
          </div>
          <div className="space-y-2 rounded-md border border-foreground/60 p-3">
            <Heading>{t.buy}</Heading>
            {t.buyItems.map((item, index) => (
              <Node key={item.title} icon={buyIcons[index]} title={item.title} note={item.note} />
            ))}
          </div>
        </div>
        <div className="rounded-md border border-dashed p-3">
          <Heading>{t.below}</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {t.belowItems.map((item, index) => (
              <Node key={item.title} icon={belowIcons[index]} title={item.title} note={item.note} />
            ))}
          </div>
        </div>
      </div>
    );
  },
);

/** One finish choice, and the five things that have to follow it. */
export const finishVariantSync = defineDiagram(
  {
    en: {
      choice: { title: 'Shopper picks a finish', note: 'Walnut instead of oak, on a phone' },
      follow: 'All of these change together',
      items: [
        { title: 'Lead photo', note: 'The walnut piece, not the oak one' },
        { title: 'Price', note: 'The walnut price, with delivery' },
        { title: 'Availability', note: 'Stock of that SKU' },
        { title: 'Delivery estimate', note: 'Its own lead time' },
        { title: '3D model', note: 'The walnut model, if each finish has one' },
      ],
      url: 'The address bar keeps the finish, so a shared link opens the same choice.',
    },
    es: {
      choice: { title: 'El cliente elige un acabado', note: 'Nogal en vez de roble, en el móvil' },
      follow: 'Todo esto cambia a la vez',
      items: [
        { title: 'Foto principal', note: 'La pieza en nogal, no la de roble' },
        { title: 'Precio', note: 'El del nogal, con envío' },
        { title: 'Disponibilidad', note: 'Stock de ese SKU' },
        { title: 'Plazo de entrega', note: 'El suyo propio' },
        { title: 'Modelo 3D', note: 'El de nogal, si cada acabado tiene el suyo' },
      ],
      url: 'La dirección guarda el acabado, así que un enlace compartido abre la misma elección.',
    },
  },
  function FinishVariantSync({ t }) {
    return (
      <div className="space-y-2">
        <Node icon={Armchair} title={t.choice.title} note={t.choice.note} isStrong />
        <FlowArrow />
        <div className="rounded-md border p-3">
          <Heading>{t.follow}</Heading>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {t.items.map((item) => (
              <Node key={item.title} title={item.title} note={item.note} />
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{t.url}</p>
      </div>
    );
  },
);
