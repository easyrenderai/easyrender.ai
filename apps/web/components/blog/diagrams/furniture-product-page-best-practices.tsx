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
    fr: {
      gallery: 'Galerie',
      galleryItems: [
        { title: 'Photo principale de la finition choisie', note: 'Change avec la finition' },
        { title: 'Face, trois quarts, côté, dos', note: 'Une vue par rôle, même lumière' },
        { title: 'Image de dimensions', note: 'Chaque mesure tracée là où elle se prend' },
        {
          title: 'Gros plan de la finition et photo en situation',
          note: 'La matière, puis le meuble chez soi',
        },
        { title: 'Vue 3D et réalité augmentée', note: 'Forme et fabrication sous tous les angles' },
      ],
      buy: 'Près du bouton panier',
      buyItems: [
        { title: 'Nom et finition choisie', note: 'Matière et couleur en toutes lettres' },
        { title: 'Prix avec livraison', note: 'Ou les frais de livraison juste en dessous' },
        { title: 'Largeur, profondeur, hauteur', note: 'Sur une ligne, avec l’unité' },
        { title: 'Délai et mode de livraison', note: 'Pied d’immeuble, pièce au choix, montage' },
      ],
      below: 'Plus bas',
      belowItems: [
        { title: 'Fiche technique complète', note: 'Hauteur d’assise, dégagements, colis, poids' },
        { title: 'Montage et entretien', note: 'Outils, temps, nettoyage' },
        { title: 'Retours', note: 'Délai, enlèvement, qui paie' },
      ],
    },
    pt: {
      gallery: 'Galeria',
      galleryItems: [
        {
          title: 'Fotografia principal do acabamento escolhido',
          note: 'Muda quando muda o acabamento',
        },
        { title: 'Frente, três quartos, lado, costas', note: 'Uma vista por função, a mesma luz' },
        { title: 'Imagem de medidas', note: 'Cada medida desenhada onde é tirada' },
        {
          title: 'Pormenor do acabamento e foto em casa',
          note: 'O material e depois a peça em uso',
        },
        { title: 'Vista 3D e RA', note: 'Forma e construção de todos os lados' },
      ],
      buy: 'Junto ao botão de compra',
      buyItems: [
        { title: 'Nome e acabamento escolhido', note: 'Material e cor por extenso' },
        { title: 'Preço com entrega', note: 'Ou o custo de entrega na linha de baixo' },
        { title: 'Largura, profundidade, altura', note: 'Numa linha, com a unidade' },
        { title: 'Prazo e tipo de entrega', note: 'À porta, na divisão, com montagem' },
      ],
      below: 'Mais abaixo',
      belowItems: [
        { title: 'Ficha técnica completa', note: 'Altura do assento, folgas, volumes, peso' },
        { title: 'Montagem e cuidados', note: 'Ferramentas, tempo, limpeza' },
        { title: 'Devoluções', note: 'Prazo, recolha, quem paga' },
      ],
    },
    de: {
      gallery: 'Galerie',
      galleryItems: [
        {
          title: 'Hauptfoto der gewählten Ausführung',
          note: 'Wechselt mit der Ausführung',
        },
        { title: 'Vorn, schräg, Seite, hinten', note: 'Eine Ansicht pro Aufgabe, gleiches Licht' },
        { title: 'Maßbild', note: 'Jedes Maß dort eingezeichnet, wo es genommen wird' },
        { title: 'Nahaufnahme und Raumfoto', note: 'Erst das Material, dann das Stück im Einsatz' },
        { title: '3D-Ansicht und AR', note: 'Form und Konstruktion von allen Seiten' },
      ],
      buy: 'Neben dem Warenkorb-Button',
      buyItems: [
        { title: 'Name und gewählte Ausführung', note: 'Material und Farbe in Worten' },
        { title: 'Preis mit Lieferung', note: 'Oder die Versandkosten eine Zeile darunter' },
        { title: 'Breite, Tiefe, Höhe', note: 'In einer Zeile, mit Einheit' },
        {
          title: 'Lieferzeit und Lieferart',
          note: 'Bordsteinkante, Verwendungsstelle, Aufbau',
        },
      ],
      below: 'Weiter unten',
      belowItems: [
        { title: 'Technische Daten', note: 'Sitzhöhe, Abstände, Kartons, Gewicht' },
        { title: 'Aufbau und Pflege', note: 'Werkzeug, Zeit, Reinigung' },
        { title: 'Retouren', note: 'Frist, Abholung, wer zahlt' },
      ],
    },
    it: {
      gallery: 'Galleria',
      galleryItems: [
        {
          title: 'Foto principale della finitura scelta',
          note: 'Cambia quando cambia la finitura',
        },
        { title: 'Fronte, tre quarti, lato, retro', note: 'Una vista per compito, stessa luce' },
        { title: 'Immagine delle misure', note: 'Ogni misura disegnata dove si prende' },
        {
          title: 'Dettaglio della finitura e foto ambientata',
          note: 'Il materiale, poi il mobile in uso',
        },
        { title: 'Vista 3D e realtà aumentata', note: 'Forma e costruzione da ogni lato' },
      ],
      buy: 'Accanto al pulsante del carrello',
      buyItems: [
        { title: 'Nome e finitura scelta', note: 'Materiale e colore in parole' },
        { title: 'Prezzo con la consegna', note: 'O il costo di spedizione nella riga sotto' },
        { title: 'Larghezza, profondità, altezza', note: 'In una riga, con l’unità' },
        {
          title: 'Tempi e modalità di consegna',
          note: 'Al piano strada, nella stanza, con montaggio',
        },
      ],
      below: 'Più in basso',
      belowItems: [
        { title: 'Scheda tecnica completa', note: 'Altezza seduta, ingombri, colli, peso' },
        { title: 'Montaggio e manutenzione', note: 'Attrezzi, tempo, pulizia' },
        { title: 'Resi', note: 'Termini, ritiro, chi paga' },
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
    fr: {
      choice: {
        title: 'Le client choisit une finition',
        note: 'Noyer au lieu de chêne, sur téléphone',
      },
      follow: 'Tout cela change ensemble',
      items: [
        { title: 'Photo principale', note: 'Le meuble en noyer, pas celui en chêne' },
        { title: 'Prix', note: 'Celui du noyer, avec la livraison' },
        { title: 'Disponibilité', note: 'Le stock de ce SKU' },
        { title: 'Délai de livraison', note: 'Celui de cette finition' },
        { title: 'Modèle 3D', note: 'Celui en noyer, si chaque finition a le sien' },
      ],
      url: 'La barre d’adresse garde la finition : un lien partagé ouvre le même choix.',
    },
    pt: {
      choice: {
        title: 'O cliente escolhe um acabamento',
        note: 'Nogueira em vez de carvalho, no telemóvel',
      },
      follow: 'Tudo isto muda ao mesmo tempo',
      items: [
        { title: 'Fotografia principal', note: 'A peça em nogueira, não a de carvalho' },
        { title: 'Preço', note: 'O da nogueira, com entrega' },
        { title: 'Disponibilidade', note: 'O stock desse SKU' },
        { title: 'Prazo de entrega', note: 'O prazo próprio' },
        { title: 'Modelo 3D', note: 'O de nogueira, se cada acabamento tiver o seu' },
      ],
      url: 'O endereço guarda o acabamento, por isso um link partilhado abre a mesma escolha.',
    },
    de: {
      choice: { title: 'Käufer wählt eine Ausführung', note: 'Nussbaum statt Eiche, am Handy' },
      follow: 'All das ändert sich gemeinsam',
      items: [
        { title: 'Hauptfoto', note: 'Das Stück in Nussbaum, nicht in Eiche' },
        { title: 'Preis', note: 'Der Preis in Nussbaum, mit Lieferung' },
        { title: 'Verfügbarkeit', note: 'Bestand dieser Artikelnummer' },
        { title: 'Lieferzeit', note: 'Die dieser Ausführung' },
        { title: '3D-Modell', note: 'Das Modell in Nussbaum, falls jede Ausführung eines hat' },
      ],
      url: 'Die Adressleiste behält die Ausführung, ein geteilter Link öffnet also dieselbe Wahl.',
    },
    it: {
      choice: {
        title: 'Chi compra sceglie una finitura',
        note: 'Noce invece di rovere, sul telefono',
      },
      follow: 'Tutto questo cambia insieme',
      items: [
        { title: 'Foto principale', note: 'Il mobile in noce, non quello in rovere' },
        { title: 'Prezzo', note: 'Quello del noce, con la consegna' },
        { title: 'Disponibilità', note: 'Le scorte di quello SKU' },
        { title: 'Tempi di consegna', note: 'I suoi, non quelli di un’altra finitura' },
        { title: 'Modello 3D', note: 'Quello in noce, se ogni finitura ha il suo' },
      ],
      url: 'L’indirizzo conserva la finitura, così un link condiviso apre la stessa scelta.',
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
