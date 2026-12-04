'use client';

import { Check, ChevronDown, Download, Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { MaterialPanel } from '@/components/material-panel';
import { ModelViewer } from '@/components/model-viewer';
import { PhotosPanel } from '@/components/photos-panel';
import { RenderNextSteps } from '@/components/render-next-steps';
import { SizePanel } from '@/components/size-panel';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { captureBrowser } from '@/lib/analytics/browser';
import { captureArOpened } from '@/lib/analytics/funnel';
import { cn } from '@/lib/utils';

function save(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// USDZ (for iOS Quick Look) is converted in the browser from the GLB, so we only store one file.
async function exportUsdz(glbUrl: string): Promise<Blob> {
  const [{ GLTFLoader }, { USDZExporter }] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/exporters/USDZExporter.js'),
  ]);
  const response = await fetch(glbUrl);
  if (!response.ok) throw new Error('Model file is unavailable');
  const data = await response.arrayBuffer();
  const gltf = await new GLTFLoader().parseAsync(data, '');
  const bytes = await new USDZExporter().parseAsync(gltf.scene);
  return new Blob([bytes as BlobPart], { type: 'model/vnd.usdz+zip' });
}

// OBJ, FBX and BLEND are converted on the server, one file per click.
const EXPORT_FORMATS = ['obj', 'fbx', 'blend'] as const;
type ExportFormat = (typeof EXPORT_FORMATS)[number];
type DownloadFormat = 'glb' | 'usdz' | ExportFormat;

// The interactive 3D viewer with AR, plus the downloads the owner is allowed.
export function ModelView({
  src,
  name,
  downloadUrl,
  exportsUrl,
  editableRenderId,
  nextStepsHref,
  isArEnabled = true,
  feedback,
  photos,
}: {
  src: string;
  name: string;
  downloadUrl?: string | null;
  /** Set for the owner when the deployment can convert: adds OBJ, FBX and BLEND downloads. */
  exportsUrl?: string | null;
  /** Set for the owner of a finished render: shows the material controls under the viewer. */
  editableRenderId?: string;
  /** Only the owner of a finished render gets the usage walkthrough. */
  nextStepsHref?: string;
  /** Admin asset links require a browser session, which native AR apps cannot carry. */
  isArEnabled?: boolean;
  /** Optional owner feedback, below the editing tools so it never pushes them down the page. */
  feedback?: ReactNode;
  /** Set for the owner: what a set of product photos costs and what they can spend. */
  photos?: { credits: number; balance: number };
}) {
  const t = useTranslations('Render');
  // Set when the owner saves a size: the model is then loaded again at that size.
  const [sizeVersion, setSizeVersion] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  const [converting, setConverting] = useState<ExportFormat | null>(null);
  const [exportError, setExportError] = useState<'usdz' | 'converted' | null>(null);
  const [viewer, setViewer] = useState<HTMLElement | null>(null);
  const [format, setFormat] = useState<DownloadFormat>('glb');

  async function exportAs(format: ExportFormat) {
    if (!exportsUrl) return;
    setConverting(format);
    setExportError(null);
    try {
      const response = await fetch(exportsUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ format }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || typeof data?.url !== 'string') throw new Error('export failed');
      captureBrowser('model_exported', { format });
      // The link answers with a download, so the page stays where it is.
      window.location.assign(data.url);
    } catch {
      setExportError('converted');
    } finally {
      setConverting(null);
    }
  }

  // One button downloads the chosen format, GLB unless the owner picked another from the arrow.
  const formats: DownloadFormat[] = ['glb', 'usdz', ...(exportsUrl ? EXPORT_FORMATS : [])];
  const isBusy = exporting || converting !== null;
  async function download(format: DownloadFormat) {
    if (!downloadUrl) return;
    if (format === 'glb') {
      captureBrowser('model_download_requested', { format: 'glb' });
      window.location.assign(downloadUrl);
    } else if (format === 'usdz') {
      setExporting(true);
      setExportError(null);
      try {
        // From the full model, not the lighter copy the viewer shows.
        save(await exportUsdz(downloadUrl), `easyrender-${name}.usdz`);
        captureBrowser('model_exported', { format: 'usdz' });
      } catch {
        setExportError('usdz');
      } finally {
        setExporting(false);
      }
    } else {
      await exportAs(format);
    }
  }
  const label = t('downloadFormat', { format: format.toUpperCase() });

  const downloads = downloadUrl ? (
    <div className="space-y-2">
      <ButtonGroup>
        {format === 'glb' ? (
          <Button variant={nextStepsHref ? 'default' : 'outline'} size="sm" asChild>
            <a
              href={downloadUrl}
              download
              onClick={() => captureBrowser('model_download_requested', { format: 'glb' })}
            >
              <Download />
              {label}
            </a>
          </Button>
        ) : (
          <Button
            variant={nextStepsHref ? 'default' : 'outline'}
            size="sm"
            disabled={isBusy}
            aria-busy={isBusy}
            onClick={() => void download(format)}
          >
            {isBusy ? <Loader2 className="animate-spin" /> : <Download />}
            {label}
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant={nextStepsHref ? 'default' : 'outline'}
              size="icon-sm"
              disabled={isBusy}
              aria-label={t('otherFormats')}
              className={nextStepsHref ? 'border-l border-primary-foreground/20' : undefined}
            >
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {formats.map((option) => (
              <DropdownMenuItem
                key={option}
                onSelect={() => {
                  setFormat(option);
                  void download(option);
                }}
              >
                {option === format ? <Check /> : <span className="size-4" aria-hidden />}
                {option === 'usdz' ? t('downloadUsdz') : option.toUpperCase()}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
      {exportError && (
        <p role="alert" className="text-sm text-destructive">
          {t(exportError === 'usdz' ? 'errors.usdz' : 'errors.export')}
        </p>
      )}
    </div>
  ) : null;

  return (
    <div className="space-y-4">
      {/* A fixed height, not the whole column: the downloads below stay on the first screen. */}
      <div className="h-[clamp(18rem,60svh,34rem)] w-full overflow-hidden rounded-xl border bg-gradient-to-b from-muted/30 to-muted">
        <ModelViewer
          src={
            sizeVersion === null ? src : `${src}${src.includes('?') ? '&' : '?'}size=${sizeVersion}`
          }
          alt={t('modelAlt', { name })}
          interactive
          ar={isArEnabled}
          lazy={false}
          onLoad={setViewer}
          onArOpen={isArEnabled ? () => captureArOpened('render_page') : undefined}
        />
      </div>
      {downloads}
      {editableRenderId && nextStepsHref ? (
        <Tabs defaultValue="materials" className="gap-4">
          <TabsList className={cn('grid w-full', photos ? 'grid-cols-4' : 'grid-cols-3')}>
            <TabsTrigger value="materials">{t('tabs.materials')}</TabsTrigger>
            <TabsTrigger value="size">{t('tabs.size')}</TabsTrigger>
            <TabsTrigger value="use">{t('tabs.use')}</TabsTrigger>
            {photos && <TabsTrigger value="photos">{t('tabs.photos')}</TabsTrigger>}
          </TabsList>
          {/* Kept mounted so an unsaved material edit survives a visit to the other tab. */}
          <TabsContent value="materials" forceMount className="data-[state=inactive]:hidden">
            <MaterialPanel renderId={editableRenderId} viewer={viewer} />
          </TabsContent>
          <TabsContent value="size">
            <SizePanel renderId={editableRenderId} onSaved={setSizeVersion} />
          </TabsContent>
          <TabsContent value="use">
            <RenderNextSteps createHref={nextStepsHref} />
          </TabsContent>
          {photos && (
            <TabsContent value="photos">
              <PhotosPanel
                renderId={editableRenderId}
                credits={photos.credits}
                balance={photos.balance}
              />
            </TabsContent>
          )}
        </Tabs>
      ) : (
        editableRenderId && (
          <>
            <MaterialPanel renderId={editableRenderId} viewer={viewer} />
            <SizePanel renderId={editableRenderId} onSaved={setSizeVersion} />
          </>
        )
      )}
      {feedback}
    </div>
  );
}
