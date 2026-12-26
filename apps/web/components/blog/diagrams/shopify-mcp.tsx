import {
  Box,
  ChevronLeft,
  ChevronRight,
  CopyPlus,
  CornerDownRight,
  Eye,
  EyeOff,
  FileSearch,
  Grid3x3,
  Hammer,
  Image,
  type LucideIcon,
  Rocket,
  ScanEye,
  Search,
  Upload,
  UserCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { defineDiagram, Heading } from './kit';

// Guide: shopify-mcp.

type StepId =
  | 'find'
  | 'preview'
  | 'approve'
  | 'build'
  | 'check'
  | 'duplicate'
  | 'upload'
  | 'verify'
  | 'publish';

/**
 * The flow, in order. To change it, edit this list and the same step in every language below; the
 * numbers follow. `store` says whether the step only reads the Shopify admin or changes it, and
 * needs the matching `store` words in the copy.
 */
const FLOW: {
  id: StepId;
  actor: 'agent' | 'person';
  icon: LucideIcon;
  store?: 'reads' | 'changes';
}[] = [
  { id: 'find', actor: 'agent', icon: Search, store: 'reads' },
  { id: 'preview', actor: 'agent', icon: Grid3x3 },
  { id: 'approve', actor: 'person', icon: UserCheck },
  { id: 'build', actor: 'agent', icon: Hammer },
  { id: 'check', actor: 'person', icon: ScanEye },
  { id: 'duplicate', actor: 'person', icon: CopyPlus, store: 'changes' },
  { id: 'upload', actor: 'person', icon: Upload, store: 'changes' },
  { id: 'verify', actor: 'agent', icon: FileSearch, store: 'reads' },
  { id: 'publish', actor: 'person', icon: Rocket, store: 'changes' },
];

type Copy = {
  agent: string;
  person: string;
  admin: string;
  reads: string;
  changes: string;
  steps: Record<StepId, { title: string; note?: string; store?: string }>;
};

const COPY: { en: Copy } & Partial<Record<string, Copy>> = {
  en: {
    agent: 'Agent',
    person: 'You',
    admin: 'Shopify admin',
    reads: 'Read only',
    changes: 'Changed',
    steps: {
      find: { title: 'Find the products without a 3D model', store: 'Products and photos' },
      preview: { title: 'Request the free preview' },
      approve: { title: 'Check the nine views and set a credit limit' },
      build: { title: 'Build the model within that limit' },
      check: { title: 'Check the model, add its size and download the GLB' },
      duplicate: {
        title: 'Duplicate the product as a draft',
        note: 'First time only',
        store: 'Draft copy, not on sale',
      },
      upload: { title: 'Upload the GLB to the draft’s media', store: 'Draft copy with the model' },
      verify: { title: 'Read the status and media back', store: 'Status, photos and model' },
      publish: {
        title: 'Preview the draft, then add the same file to the original product',
        store: 'Product on sale, now in 3D',
      },
    },
  },
  es: {
    agent: 'Agente',
    person: 'Tú',
    admin: 'Panel de control de Shopify',
    reads: 'Solo lectura',
    changes: 'Cambio',
    steps: {
      find: { title: 'Buscar los productos sin modelo 3D', store: 'Productos y fotos' },
      preview: { title: 'Pedir la vista previa gratis' },
      approve: { title: 'Revisar las nueve vistas y fijar un límite de créditos' },
      build: { title: 'Crear el modelo sin pasar de ese límite' },
      check: { title: 'Revisar el modelo, añadir sus medidas y descargar el GLB' },
      duplicate: {
        title: 'Duplicar el producto como borrador',
        note: 'Solo la primera vez',
        store: 'Copia en borrador, no a la venta',
      },
      upload: {
        title: 'Subir el GLB a la sección Multimedia del borrador',
        store: 'Copia en borrador con el modelo',
      },
      verify: {
        title: 'Volver a leer el estado y los archivos del borrador',
        store: 'Estado, fotos y modelo',
      },
      publish: {
        title: 'Previsualizar el borrador y añadir el mismo archivo al producto original',
        store: 'Producto a la venta, ahora con 3D',
      },
    },
  },
  de: {
    agent: 'Agent',
    person: 'Du',
    admin: 'Shopify-Adminbereich',
    reads: 'Nur gelesen',
    changes: 'Geändert',
    steps: {
      find: { title: 'Produkte ohne 3D‑Modell finden', store: 'Produkte und Fotos' },
      preview: { title: 'Kostenlose Vorschau anfordern' },
      approve: { title: 'Die neun Ansichten prüfen und eine Credit-Obergrenze festlegen' },
      build: { title: 'Modell innerhalb dieser Obergrenze bauen' },
      check: { title: 'Modell prüfen, Maße ergänzen und GLB herunterladen' },
      duplicate: {
        title: 'Produkt als Entwurf duplizieren',
        note: 'Nur beim ersten Mal',
        store: 'Kopie als Entwurf, nicht im Verkauf',
      },
      upload: {
        title: 'GLB in die Medien des Entwurfs hochladen',
        store: 'Entwurf mit dem Modell',
      },
      verify: {
        title: 'Status und Medien noch einmal auslesen',
        store: 'Status, Fotos und Modell',
      },
      publish: {
        title: 'Entwurf ansehen, dann dieselbe Datei beim Original hinzufügen',
        store: 'Produkt im Verkauf, jetzt in 3D',
      },
    },
  },
  fr: {
    agent: 'Agent',
    person: 'Toi',
    admin: 'Admin Shopify',
    reads: 'Lecture seule',
    changes: 'Modifié',
    steps: {
      find: { title: 'Trouver les produits sans modèle 3D', store: 'Produits et photos' },
      preview: { title: 'Demander l’aperçu gratuit' },
      approve: { title: 'Vérifier les neuf vues et fixer un plafond de crédits' },
      build: { title: 'Construire le modèle sans dépasser ce plafond' },
      check: { title: 'Vérifier le modèle, ajouter ses dimensions, télécharger le GLB' },
      duplicate: {
        title: 'Dupliquer le produit en brouillon',
        note: 'La première fois seulement',
        store: 'Copie en brouillon, pas en vente',
      },
      upload: {
        title: 'Importer le GLB dans les médias du brouillon',
        store: 'Brouillon avec le modèle',
      },
      verify: { title: 'Relire le statut et les médias', store: 'Statut, photos et modèle' },
      publish: {
        title: 'Prévisualiser le brouillon, puis ajouter le même fichier au produit d’origine',
        store: 'Produit en vente, désormais en 3D',
      },
    },
  },
  it: {
    agent: 'Agente',
    person: 'Tu',
    admin: 'Pannello di controllo Shopify',
    reads: 'Sola lettura',
    changes: 'Modificato',
    steps: {
      find: { title: 'Trovare i prodotti senza modello 3D', store: 'Prodotti e foto' },
      preview: { title: 'Richiedere l’anteprima gratuita' },
      approve: { title: 'Controllare le nove viste e fissare un tetto di crediti' },
      build: { title: 'Creare il modello senza superare quel tetto' },
      check: { title: 'Controllare il modello, aggiungere le misure e scaricare il GLB' },
      duplicate: {
        title: 'Duplicare il prodotto come bozza',
        note: 'Solo la prima volta',
        store: 'Copia in bozza, non in vendita',
      },
      upload: {
        title: 'Caricare il GLB nei contenuti multimediali della bozza',
        store: 'Copia in bozza con il modello',
      },
      verify: {
        title: 'Ricontrollare lo stato e i contenuti multimediali',
        store: 'Stato, foto e modello',
      },
      publish: {
        title: 'Vedere la bozza in anteprima, poi aggiungere lo stesso file all’originale',
        store: 'Prodotto in vendita, ora in 3D',
      },
    },
  },
  pt: {
    agent: 'Agente',
    person: 'Tu',
    admin: 'Painel da Shopify',
    reads: 'Só leitura',
    changes: 'Alterado',
    steps: {
      find: { title: 'Encontrar os produtos sem modelo 3D', store: 'Produtos e fotografias' },
      preview: { title: 'Pedir a pré‑visualização gratuita' },
      approve: { title: 'Rever as nove vistas e definir um limite de créditos' },
      build: { title: 'Criar o modelo sem passar desse limite' },
      check: { title: 'Verificar o modelo, acrescentar as medidas e descarregar o GLB' },
      duplicate: {
        title: 'Duplicar o produto como rascunho',
        note: 'Só na primeira vez',
        store: 'Cópia em rascunho, não está à venda',
      },
      upload: { title: 'Carregar o GLB na multimédia do rascunho', store: 'Rascunho com o modelo' },
      verify: {
        title: 'Voltar a ler o estado e a multimédia',
        store: 'Estado, fotografias e modelo',
      },
      publish: {
        title: 'Ver o rascunho e juntar o mesmo ficheiro ao produto original',
        store: 'Produto à venda, agora em 3D',
      },
    },
  },
};

// Three lanes with a gutter between them for the arrows, from `md`.
const LANES = 'md:grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)]';
// A person's step is a solid six-sided block, so it reads as a gate by its outline alone.
const GATE =
  '[clip-path:polygon(1rem_0,calc(100%_-_1rem)_0,100%_50%,calc(100%_-_1rem)_100%,1rem_100%,0_50%)]';
// Long German and Italian words break in a narrow lane; short ones never do.
const HYPHENS = 'hyphens-auto [hyphenate-limit-chars:10_4_4]';

/** Who does each step: every change to the store is made by a person, the agent only reads it. */
export const shopifyMcpSteps = defineDiagram(COPY, function ShopifyMcpSteps({ t }) {
  return (
    <div className="relative">
      <div className={cn('absolute inset-0 hidden md:grid', LANES)} aria-hidden>
        {['md:col-start-1', 'md:col-start-3', 'md:col-start-5'].map((column) => (
          <div key={column} className={cn('row-start-1 rounded-md bg-muted/50', column)} />
        ))}
      </div>
      <div className={cn('relative hidden pt-3 pb-1 text-center md:grid', LANES)}>
        <Heading>{t.agent}</Heading>
        <span />
        <Heading>{t.person}</Heading>
        <span />
        <Heading>{t.admin}</Heading>
      </div>
      <ol className="relative space-y-2.5 md:space-y-2 md:py-2">
        {FLOW.map(({ id, actor, icon: Icon, store }, index) => {
          const isPerson = actor === 'person';
          const words = t.steps[id];
          return (
            <li key={id} className={cn('grid items-center gap-1.5 md:gap-0', LANES)}>
              <div
                className={cn(
                  'row-start-1 flex items-center gap-2.5 py-2.5 text-sm font-medium leading-snug md:mx-2',
                  isPerson
                    ? cn('ml-8 bg-foreground px-6 text-background md:col-start-3', GATE)
                    : 'mr-8 rounded-md border bg-background px-3 md:col-start-1',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-xs tabular-nums',
                    isPerson ? 'text-background' : 'text-muted-foreground',
                  )}
                >
                  {index + 1}
                </span>
                <span className={cn('min-w-0 flex-1 text-balance', HYPHENS)}>
                  <span className="block text-xs font-normal md:hidden">
                    {isPerson ? t.person : t.agent}
                  </span>
                  {words.title}
                  {words.note && (
                    <span className="mt-0.5 block text-xs font-normal">{words.note}</span>
                  )}
                </span>
                <Icon className="size-4 shrink-0" aria-hidden />
              </div>
              {store && (
                <>
                  <div
                    className={cn(
                      'row-start-1 -mx-2 hidden items-center text-muted-foreground md:col-end-5 md:flex',
                      isPerson ? 'md:col-start-4' : 'md:col-start-2',
                    )}
                    aria-hidden
                  >
                    {store === 'reads' && <ChevronLeft className="-mr-2.5 size-4 shrink-0" />}
                    <span
                      className={cn(
                        'flex-1 border-t border-muted-foreground',
                        store === 'reads' && 'border-dashed',
                      )}
                    />
                    {store === 'changes' && <ChevronRight className="-ml-2.5 size-4 shrink-0" />}
                  </div>
                  <div
                    className={cn(
                      'flex items-start gap-2 text-xs leading-snug md:col-start-5 md:row-start-1 md:mx-2 md:rounded-md md:border md:bg-background md:px-3 md:py-2',
                      isPerson ? 'ml-12 md:border-foreground/50' : 'ml-4 md:border-dashed',
                    )}
                  >
                    <CornerDownRight
                      className="size-4 shrink-0 text-muted-foreground md:hidden"
                      aria-hidden
                    />
                    <p className={cn('min-w-0 text-pretty', HYPHENS)}>
                      <span className="text-muted-foreground md:block">
                        <span className="md:hidden">{t.admin} · </span>
                        {t[store]}
                        <span className="md:hidden"> · </span>
                      </span>
                      <span className="font-medium">{words.store}</span>
                    </p>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
});

/** A product has a status and its files do not: the same model is hidden or on show by its product. */
export const shopifyDraftVsActive = defineDiagram(
  {
    en: {
      status: 'Product status',
      photos: 'Photos',
      model: '3D model',
      files: 'Files have no draft state of their own',
      shop: 'In your shop',
      draft: {
        status: 'Draft',
        title: 'Customers can’t see it',
        note: 'Product, photos and model stay hidden',
      },
      active: {
        status: 'Active',
        title: 'On sale',
        note: 'A model you add can show as soon as Shopify has processed it',
      },
    },
    es: {
      status: 'Estado del producto',
      photos: 'Fotos',
      model: 'Modelo 3D',
      files: 'Un archivo no puede estar en borrador',
      shop: 'En tu tienda',
      draft: {
        status: 'Borrador',
        title: 'Los clientes no lo ven',
        note: 'Producto, fotos y modelo siguen ocultos',
      },
      active: {
        status: 'Activo',
        title: 'A la venta',
        note: 'Si añades un modelo, puede verse en cuanto Shopify lo procese',
      },
    },
    de: {
      status: 'Produktstatus',
      photos: 'Fotos',
      model: '3D‑Modell',
      files: 'Dateien haben keinen Entwurfsstatus',
      shop: 'In deinem Shop',
      draft: {
        status: 'Entwurf',
        title: 'Für Kunden nicht sichtbar',
        note: 'Produkt, Fotos und Modell bleiben verborgen',
      },
      active: {
        status: 'Aktiv',
        title: 'Im Verkauf',
        note: 'Ein neues Modell kann erscheinen, sobald Shopify es verarbeitet hat',
      },
    },
    fr: {
      status: 'Statut du produit',
      photos: 'Photos',
      model: 'Modèle 3D',
      files: 'Un fichier n’a pas d’état brouillon',
      shop: 'Dans ta boutique',
      draft: {
        status: 'Brouillon',
        title: 'Invisible pour tes clients',
        note: 'Produit, photos et modèle restent cachés',
      },
      active: {
        status: 'Actif',
        title: 'En vente',
        note: 'Un modèle que tu ajoutes peut s’afficher dès que Shopify l’a traité',
      },
    },
    it: {
      status: 'Stato del prodotto',
      photos: 'Foto',
      model: 'Modello 3D',
      files: 'I file non hanno lo stato di bozza',
      shop: 'Nel tuo negozio',
      draft: {
        status: 'Bozza',
        title: 'I clienti non lo vedono',
        note: 'Prodotto, foto e modello restano nascosti',
      },
      active: {
        status: 'Attivo',
        title: 'In vendita',
        note: 'Il modello che aggiungi può comparire appena Shopify lo ha elaborato',
      },
    },
    pt: {
      status: 'Estado do produto',
      photos: 'Fotografias',
      model: 'Modelo 3D',
      files: 'Os ficheiros não têm estado de rascunho',
      shop: 'Na tua loja',
      draft: {
        status: 'Rascunho',
        title: 'Os clientes não o veem',
        note: 'Produto, fotografias e modelo continuam ocultos',
      },
      active: {
        status: 'Ativo',
        title: 'À venda',
        note: 'Se acrescentares um modelo, pode aparecer assim que a Shopify o processar',
      },
    },
  },
  function ShopifyDraftVsActive({ t }) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        {[t.draft, t.active].map((state) => {
          const isLive = state === t.active;
          return (
            <div key={state.status} className="flex flex-col">
              <div
                className={cn(
                  'rounded-md border p-3',
                  isLive ? 'border-foreground' : 'border-dashed border-muted-foreground/60',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Heading>{t.status}</Heading>
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-0.5 text-xs font-medium',
                      isLive
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-dashed border-muted-foreground/60',
                    )}
                  >
                    {state.status}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { icon: Image, name: t.photos },
                    { icon: Box, name: t.model },
                  ].map(({ icon: Icon, name }) => (
                    <div
                      key={name}
                      className="flex flex-col items-center gap-1.5 rounded-md bg-muted px-2 py-3 text-sm font-medium"
                    >
                      <Icon className="size-5" aria-hidden />
                      {name}
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">{t.files}</p>
              </div>
              <div
                className={cn(
                  'mx-auto h-6 border-l',
                  isLive ? 'border-foreground' : 'border-dashed border-muted-foreground',
                )}
                aria-hidden
              />
              <div
                className={cn(
                  'flex flex-1 gap-3 rounded-md border p-3',
                  isLive
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-dashed border-muted-foreground/60',
                )}
              >
                {isLive ? (
                  <Eye className="size-5 shrink-0" aria-hidden />
                ) : (
                  <EyeOff className="size-5 shrink-0" aria-hidden />
                )}
                <div className="min-w-0">
                  <p className="text-xs">{t.shop}</p>
                  <p className="text-sm font-medium leading-snug">{state.title}</p>
                  <p className="mt-1 text-xs leading-snug text-pretty">{state.note}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  },
);
