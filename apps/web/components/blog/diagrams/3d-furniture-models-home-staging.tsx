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
  },
  function StagingPlacementFlow({ t }) {
    const icons = [Compass, Footprints, Ruler, Move3d, Lightbulb, Camera];
    return (
      <ol className="space-y-1">
        {t.steps.map((step, index) => (
          <li key={step.title} className="space-y-1">
            <div className="flex items-stretch gap-2">
              <Node
                icon={icons[index]}
                title={step.title}
                note={step.note}
                className="flex-1"
                isStrong={index === t.steps.length - 1}
              />
              <div className="flex w-28 shrink-0 items-center justify-center sm:w-36">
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
