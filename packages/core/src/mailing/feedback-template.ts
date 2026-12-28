import { AppError } from '../errors';
import { isServiceEmailLocale } from '../service-email-locale';
import { escapeMailHtml } from './security';
import type { MailPayload, ResendConfig } from './transport';

export type FeedbackMailCopy = {
  subject: string;
  preheader: string;
  body: string;
  /** A last line that ends in the one optional link, labelled `action`. */
  ps?: string;
  action?: string;
  lang?: string;
};
export type FeedbackFooterCopy = { reason: string; unsubscribe: string };

/**
 * A letter from a person, not a newsletter: text, one optional link and a small footer. No colours
 * for the text, so the mail client picks readable ones in light and in dark mode.
 */
export function buildFeedbackMailPayload(
  mail: {
    to: string;
    copy: FeedbackMailCopy;
    footer: FeedbackFooterCopy;
    /** Where the `ps` link goes; ignored for a letter without one. */
    actionUrl?: string;
    /** The page with the button that stops these emails. */
    unsubscribeUrl: string;
    /** The endpoint a mailbox provider posts to for one-click unsubscribe (RFC 8058). */
    oneClickUrl: string;
  },
  config: ResendConfig,
  sender: { from: string; replyTo: string },
): MailPayload {
  const { copy, footer } = mail;
  const link =
    copy.ps && copy.action && mail.actionUrl
      ? { ps: copy.ps, label: copy.action, url: mail.actionUrl }
      : null;
  const urls = [mail.unsubscribeUrl, mail.oneClickUrl, ...(link ? [link.url] : [])];
  if (
    /[\r\n]/.test(mail.to + copy.subject) ||
    urls.some((url) => new URL(url).origin !== config.appUrl)
  )
    throw new AppError('Invalid service email', 400, 'invalid_service_email');
  const html = (text: string) => escapeMailHtml(text).replace(/\n/g, '<br>');
  const anchor = (url: string, label: string, style = '') =>
    `<a href="${escapeMailHtml(url)}"${style}>${escapeMailHtml(label)}</a>`;
  const paragraphs = copy.body
    .split(/\n{2,}/)
    .map((paragraph) => `<p style="margin:0 0 16px">${html(paragraph)}</p>`);
  if (link)
    paragraphs.push(
      `<p style="margin:0 0 16px">${html(link.ps)} ${anchor(link.url, link.label)}</p>`,
    );
  const lang = copy.lang === 'pt-PT' || isServiceEmailLocale(copy.lang) ? copy.lang : 'en';
  return {
    from: sender.from,
    to: [mail.to],
    reply_to: sender.replyTo,
    subject: copy.subject,
    text: [
      copy.body,
      link && `${link.ps}\n${link.url}`,
      `${footer.reason}\n${footer.unsubscribe}\n${mail.unsubscribeUrl}\n${config.identity}`,
    ]
      .filter(Boolean)
      .join('\n\n'),
    html: `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${escapeMailHtml(copy.subject)}</title>
<style>:root{color-scheme:light dark}@media (prefers-color-scheme:dark){.footer{color:#a3a3a3!important}}</style></head>
<body style="margin:0;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all">${escapeMailHtml(copy.preheader)}</div>
<div style="max-width:600px;overflow-wrap:anywhere">
${paragraphs.join('\n')}
<p class="footer" style="margin:32px 0 0;font-size:12px;color:#6b6b6b">${html(footer.reason)} ${anchor(mail.unsubscribeUrl, footer.unsubscribe, ' style="color:inherit"')}<br>${html(config.identity)}</p>
</div></body></html>`,
    headers: {
      'List-Unsubscribe': `<${mail.oneClickUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  };
}
