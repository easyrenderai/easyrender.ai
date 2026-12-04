import { Camera, Compass, Footprints, Lightbulb, Move3d, Ruler } from 'lucide-react';
import { defineDiagram, FlowArrow, Node, Tag } from './kit';

// Guide: 3d-furniture-models-home-staging.

/** The order to place a furniture model in a room scene, with the check that closes each step. */
export const stagingPlacementFlow = defineDiagram(
  {
    en: {
      steps: [
        {
          title: 'Orient',
          note: 'Front view shows the front of the piece; rotation applied',
          check: 'Front view',
        },
        {
          title: 'Set the origin',
          note: 'Origin on the floor, under the piece; location reads zero',
          check: 'Base at zero',
        },
        {
          title: 'Size from the spec sheet',
          note: 'Uniform scale to the measured width; scale applied',
          check: 'Dimensions panel',
        },
        {
          title: 'Place in the room',
          note: 'Feet on the floor plane, clear of walls and other pieces',
          check: 'Top view',
        },
        {
          title: 'Match the light',
          note: 'Same direction and softness as the window or lamps',
          check: 'Contact shadow',
        },
        {
          title: 'Review from the cameras',
          note: 'Final camera, then one second angle',
          check: 'Two renders',
        },
      ],
    },
    es: {
      steps: [
        {
          title: 'Orientar',
          note: 'La vista frontal enseña el frente de la pieza; rotación aplicada',
          check: 'Vista frontal',
        },
        {
          title: 'Fijar el origen',
          note: 'Origen en el suelo, bajo la pieza; la posición marca cero',
          check: 'Base en cero',
        },
        {
          title: 'Medidas de la ficha técnica',
          note: 'Escala uniforme al ancho medido; escala aplicada',
          check: 'Panel de dimensiones',
        },
        {
          title: 'Colocar en la estancia',
          note: 'Patas en el plano del suelo, sin tocar paredes ni otras piezas',
          check: 'Vista superior',
        },
        {
          title: 'Igualar la luz',
          note: 'Misma dirección y suavidad que la ventana o las lámparas',
          check: 'Sombra de contacto',
        },
        {
          title: 'Revisar desde las cámaras',
          note: 'La cámara final y un segundo ángulo',
          check: 'Dos renders',
        },
      ],
    },
    fr: {
      steps: [
        {
          title: 'Orienter',
          note: 'La vue Front montre l’avant du meuble ; rotation appliquée',
          check: 'Vue Front',
        },
        {
          title: 'Placer l’origine',
          note: 'Origine au sol, sous le meuble ; la position affiche zéro',
          check: 'Base à zéro',
        },
        {
          title: 'Mesures de la fiche technique',
          note: 'Échelle uniforme à la largeur mesurée ; échelle appliquée',
          check: 'Panneau Dimensions',
        },
        {
          title: 'Placer dans la pièce',
          note: 'Pieds sur le plan du sol, à l’écart des murs et des autres meubles',
          check: 'Vue Top',
        },
        {
          title: 'Accorder la lumière',
          note: 'Même direction et même douceur que la fenêtre ou les lampes',
          check: 'Ombre de contact',
        },
        {
          title: 'Vérifier depuis les caméras',
          note: 'La caméra finale, puis un second angle',
          check: 'Deux rendus',
        },
      ],
    },
    pt: {
      steps: [
        {
          title: 'Orientar',
          note: 'A vista frontal mostra a frente da peça; rotação aplicada',
          check: 'Vista frontal',
        },
        {
          title: 'Definir a origem',
          note: 'Origem no chão, por baixo da peça; a posição marca zero',
          check: 'Base em zero',
        },
        {
          title: 'Medidas da ficha técnica',
          note: 'Escala uniforme até à largura medida; escala aplicada',
          check: 'Painel de dimensões',
        },
        {
          title: 'Colocar na divisão',
          note: 'Pés no plano do chão, afastados das paredes e de outras peças',
          check: 'Vista de cima',
        },
        {
          title: 'Acertar a luz',
          note: 'A mesma direção e suavidade da janela ou dos candeeiros',
          check: 'Sombra de contacto',
        },
        {
          title: 'Rever a partir das câmaras',
          note: 'A câmara final e depois um segundo ângulo',
          check: 'Dois renders',
        },
      ],
    },
    de: {
      steps: [
        {
          title: 'Ausrichten',
          note: 'Die Vorderansicht zeigt die Front des Stücks; Drehung angewendet',
          check: 'Vorderansicht',
        },
        {
          title: 'Ursprung setzen',
          note: 'Ursprung am Boden, unter dem Stück; die Position zeigt null',
          check: 'Basis auf null',
        },
        {
          title: 'Maße vom Datenblatt',
          note: 'Gleichmäßig auf die gemessene Breite skaliert; Skalierung angewendet',
          check: 'Maße im Panel',
        },
        {
          title: 'Im Raum platzieren',
          note: 'Füße auf der Bodenebene, mit Abstand zu Wänden und anderen Stücken',
          check: 'Draufsicht',
        },
        {
          title: 'Licht angleichen',
          note: 'Gleiche Richtung und Weichheit wie Fenster oder Lampen',
          check: 'Kontaktschatten',
        },
        {
          title: 'Aus den Kameras prüfen',
          note: 'Die finale Kamera, dann ein zweiter Blickwinkel',
          check: 'Zwei Renderings',
        },
      ],
    },
    it: {
      steps: [
        {
          title: 'Orientare',
          note: 'La vista frontale mostra il fronte del pezzo; rotazione applicata',
          check: 'Vista frontale',
        },
        {
          title: 'Fissare l’origine',
          note: 'Origine a terra, sotto il pezzo; la posizione segna zero',
          check: 'Base a zero',
        },
        {
          title: 'Misure dalla scheda tecnica',
          note: 'Scala uniforme sulla larghezza misurata; scala applicata',
          check: 'Pannello Dimensions',
        },
        {
          title: 'Posizionare nella stanza',
          note: 'Piedi sul piano del pavimento, staccati da pareti e altri mobili',
          check: 'Vista dall’alto',
        },
        {
          title: 'Adattare la luce',
          note: 'Stessa direzione e morbidezza della finestra o delle lampade',
          check: 'Ombra di contatto',
        },
        {
          title: 'Controllare dalle camere',
          note: 'La camera finale, poi una seconda angolazione',
          check: 'Due render',
        },
      ],
    },
  },
  function StagingPlacementFlow({ t }) {
    const icons = [Compass, Footprints, Ruler, Move3d, Lightbulb, Camera];
    return (
      <ol className="space-y-1">
        {t.steps.map((step, index) => (
          <li key={step.title} className="space-y-1">
            {/* On a phone the check sits under its step: a fixed column beside it is too narrow
                for "Kontaktschatten". From `sm` it is a column on the right. */}
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-stretch sm:gap-2">
              <Node
                icon={icons[index]}
                title={step.title}
                note={step.note}
                className="flex-1"
                isStrong={index === t.steps.length - 1}
              />
              <div className="flex shrink-0 items-center sm:w-36 sm:justify-center">
                <Tag>{step.check}</Tag>
              </div>
            </div>
            {index < t.steps.length - 1 && <FlowArrow />}
          </li>
        ))}
      </ol>
    );
  },
);
