import { stagingPlacementFlow } from './3d-furniture-models-home-staging';
import { lightSetup } from './3d-product-rendering';
import { aiEditRisk, aiReviewLoop } from './ai-product-photography';
import { qrLinkPath, qrPrintAnatomy } from './ar-qr-code';
import { arPilotLoop, retailArTypes } from './augmented-reality-in-retail';
import { generatorFairTest } from './best-ai-3d-model-generators';
import { blenderMcpHandoff } from './blender-mcp-product-workflow';
import { assistant3dRoutes } from './chatgpt-3d-model';
import { sideboardPhotoPick, storeFiles } from './ecommerce';
import { embedRequestOrder } from './embed-3d-model';
import { glbAnatomy, quickLookPath, usdzAnatomy } from './formats';
import { finishVariantSync, furniturePageLayout } from './furniture-product-page-best-practices';
import { filterUrlCount, furnitureUrlMap } from './furniture-store-seo';
import { glbUsdzPairing } from './glb-vs-usdz';
import {
  componentInsertionPoint,
  sketchupImportRoutes,
} from './import-furniture-models-into-sketchup';
import { jewelryFocusStack, jewelryLightSetup } from './jewelry-photography';
import type { Diagram } from './kit';
import {
  aiLabelDecision,
  metadataExportPath,
  visibleLabelExample,
} from './label-ai-product-images';
import { scanPhotosOrOnePhoto } from './lidar-vs-photo';
import { deliveryTermsHandover, lineSheetAnatomy } from './line-sheet';
import { geometryOrTexture, silhouetteSegments } from './low-poly-vs-high-poly';
import { blockoutSideTable, methodDecisionTree, photogrammetryRings } from './methods';
import { catalogRowStates } from './n8n-batch-3d-catalog';
import { objLinks } from './obj-file';
import { objFbxPackages } from './obj-vs-fbx';
import { imageTo3dPipeline, photoVsPhotogrammetry } from './photo-to-3d';
import { cameraHeight, lensDistance, windowLightSetup } from './photography';
import { photoOrderCost, priceTiers } from './product-photography-cost';
import { shoeCameraHeight, shoeCameraPositions } from './shoe-photography';
import { shopifyDraftVsActive, shopifyMcpSteps } from './shopify-mcp';
import { sketchRoute } from './sketch-to-3d-model';
import { hostedVsSelfHosted } from './sketchfab';
import { listingTitle, vintageShotList } from './vintage';

// Every diagram a guide can show, by the name used after `diagram:` in the markdown. The names
// are also listed in lib/blog/images.ts (BLOG_DIAGRAMS), which stays free of React so the parser
// and its tests do not load components; content.test.ts checks that the two lists match.
export const DIAGRAMS: Record<string, Diagram> = {
  'photo-vs-photogrammetry': photoVsPhotogrammetry,
  'image-to-3d-pipeline': imageTo3dPipeline,
  'window-light-setup': windowLightSetup,
  'camera-height': cameraHeight,
  'lens-distance': lensDistance,
  'store-files': storeFiles,
  'sideboard-photo-pick': sideboardPhotoPick,
  'vintage-shot-list': vintageShotList,
  'listing-title': listingTitle,
  'glb-anatomy': glbAnatomy,
  'method-decision-tree': methodDecisionTree,
  'photogrammetry-rings': photogrammetryRings,
  'blockout-side-table': blockoutSideTable,
  'usdz-anatomy': usdzAnatomy,
  'quick-look-path': quickLookPath,
  'furniture-page-layout': furniturePageLayout,
  'finish-variant-sync': finishVariantSync,
  'staging-placement-flow': stagingPlacementFlow,
  'sketchup-import-routes': sketchupImportRoutes,
  'component-insertion-point': componentInsertionPoint,
  'hosted-vs-self-hosted': hostedVsSelfHosted,
  'glb-usdz-pairing': glbUsdzPairing,
  'obj-fbx-packages': objFbxPackages,
  'catalog-row-states': catalogRowStates,
  'blender-mcp-handoff': blenderMcpHandoff,
  'jewelry-light-setup': jewelryLightSetup,
  'jewelry-focus-stack': jewelryFocusStack,
  'ai-edit-risk': aiEditRisk,
  'ai-review-loop': aiReviewLoop,
  'shoe-camera-positions': shoeCameraPositions,
  'shoe-camera-height': shoeCameraHeight,
  'geometry-or-texture': geometryOrTexture,
  'silhouette-segments': silhouetteSegments,
  'generator-fair-test': generatorFairTest,
  'line-sheet-anatomy': lineSheetAnatomy,
  'delivery-terms-handover': deliveryTermsHandover,
  'shopify-mcp-steps': shopifyMcpSteps,
  'shopify-draft-vs-active': shopifyDraftVsActive,
  'assistant-3d-routes': assistant3dRoutes,
  'embed-request-order': embedRequestOrder,
  'qr-print-anatomy': qrPrintAnatomy,
  'qr-link-path': qrLinkPath,
  'retail-ar-types': retailArTypes,
  'ar-pilot-loop': arPilotLoop,
  'furniture-url-map': furnitureUrlMap,
  'filter-url-count': filterUrlCount,
  'sketch-route': sketchRoute,
  'scan-photos-or-one-photo': scanPhotosOrOnePhoto,
  'obj-links': objLinks,
  'light-setup': lightSetup,
  'photo-order-cost': photoOrderCost,
  'price-tiers': priceTiers,
  'ai-label-decision': aiLabelDecision,
  'metadata-export-path': metadataExportPath,
  'visible-label-example': visibleLabelExample,
};
