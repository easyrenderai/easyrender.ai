<div class="easyrender-ar">
  <button type="button" class="btn btn-primary easyrender-ar__button easyrender-ar__open" aria-expanded="false" data-easyrender-embed="{$er_links.embed|escape:'html':'UTF-8'}">{l s='View in 3D' mod='easyrender3d'}</button>
  <a class="btn btn-primary easyrender-ar__button easyrender-ar__room" href="{$er_links.ar|escape:'html':'UTF-8'}" target="_blank" rel="noopener">{l s='View in your room' mod='easyrender3d'}</a>
  <figure class="easyrender-ar__qr">
    <img src="{$er_links.qr|escape:'html':'UTF-8'}" alt="{l s='QR code: scan with your phone to see this piece in your room' mod='easyrender3d'}" width="140" height="140" loading="lazy">
    <figcaption>{l s='Scan with your phone to see it in your room' mod='easyrender3d'}</figcaption>
  </figure>
</div>
