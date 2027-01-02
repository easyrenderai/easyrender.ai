# Educational onboarding and service email

This implements the approved 30-day educational series, not a blanket subscription at account creation. New accounts see an optional card in Dashboard/Account; email/password and Google users take the same explicit path. Select Spanish or English, consent, request an email and confirm using the button in that email. Neither a cookie choice nor an analytics event grants marketing permission. Historical accounts are not imported.

## Content and scheduling

`messages/{es,en}.json:MailingEmails` contains 54 complete messages per language: nine routes, days 0/2/5/10/20/28. `MailingSystem` contains confirmation/footer copy. `lib/mailing.ts` maps reviewed acquisition paths to routes; unknown paths use general. It uses the existing first-touch `User.landing_path`, never a questionnaire or speculative keyword match. Language is selected explicitly; other languages are not silently sent English.

The window is 30 full days from the first educational confirmation (`confirmedAt`), not registration or account-email verification. Pending confirmation has no program end date. A purchase, retry, return visit or resubscription never resets this first anchor. Existing confirmed subscriptions derive their deadline from their stored confirmation timestamp; no historical timestamps are invented. Each slot is eligible only for its own 24-hour window; missed slots are not replayed. Introductory day-0/day-2 lessons are skipped after a paid purchase or an owned ready GLB; the formats day-2 lesson remains relevant to an existing result. Messages requiring a task/result are skipped without that evidence. Eligibility is checked again before dispatch. No purchase automatically stops later relevant education.

Every educational message includes an action link: the latest owned ready model, otherwise an owned ready preview, otherwise the dashboard. Links use private app routes, never signed asset URLs or another owner's model. Agency/API day-20 examples teach cost and margin calculations without hypothetical currency amounts. Offline exercises are not treated as completed from a click.

Educational sends are limited to 09:00–18:59 in the selected browser timezone, and 1 per rolling 24h, 3 per 7d, 6 per 30d. An owned in-progress render or a failure in the previous 24h pauses education. Purchase/access/security email is outside this program. Newsletter and offers are not enabled or covered by this consent.

## Delivery and recovery

- Additive Prisma models store consent history, subscription and immutable outbox payloads; deleting a user cascades their subscription and deliveries. No production database is pushed from a laptop.
- Confirmation is explicitly requested; POST activates the subscription. GET pages never confirm or unsubscribe, protecting against link preview scanners. Unsubscribe also supports RFC8058 POST with a signed token.
- Cron `/api/cron/email` uses `CRON_SECRET` and runs every 15 minutes. Explicit confirmation requests can be dispatched after the response and bypass promotional quiet hours; the outbox/cron recover interrupted work. A confirmation expires within 24 hours; the first successful confirmation starts the educational window. A later re-confirmation keeps the original deadline. An explicit resend requires one hour between requests and allows at most three requests per rolling day; it rotates the confirmation nonce and invalidates the previous link.
- A database lock serializes claims for the account; the persisted delivery ID becomes the provider idempotency key. Payload is never reconstructed on a retry.
- Retries stop after six attempts or 23 hours from the first attempt, and always before the content/program deadline. Uncertain expired attempts are held for reconciliation; never re-send with a fresh key. Resend documents a [24-hour idempotency window](https://resend.com/docs/dashboard/emails/idempotency-keys). A `409 concurrent_idempotent_requests` retries the same snapshot/key; a payload-conflict response is terminal. Never bypass a conflict by issuing a new key automatically.
- Provider acceptance is distinct from delivery. Signed raw webhooks record `email.delivered`, `email.bounced`, `email.complained`, `email.failed` and `email.suppressed` as immutable provider receipts, deduplicated by Svix event ID. Receipts arriving before the send response are reconciled when its provider ID is persisted. Failure marks that delivery failed without revoking subscriber consent; provider suppression, hard bounce or complaint stops pending mail and makes suppression sticky. An event for an earlier address updates the old delivery but does not suppress a different, newly confirmed address. Late/replayed delivery or failure never clears suppression. All facts remain in the receipt ledger; the summary status gives complaint/bounce/suppression priority over delivery, and verified delivery priority over failure.
- Check consent, address, pause, expiry and pressure again before dispatch. A request already handed to the provider cannot be recalled by a later unsubscribe; no further deliveries are allowed.
- No open pixel or click tracker is added by the app. Disable provider-level open/click tracking as part of domain configuration. Token pages are noindex/no-referrer/no-store and excluded from analytics; tokens must not enter error telemetry.

## Production setup (required before enablement)

1. Provision the selected provider account. The implementation uses Resend's REST API and Svix webhook verification. No provider subscription or domain was purchased by this change.
2. Verify the sending domain with the exact DNS records supplied by Resend. Check DKIM/SPF and the domain's DMARC policy; do not overwrite existing mail records blindly. Use a real reply mailbox.
3. Use the sender `Jorge Rodríguez <info@send.easyrender.ai>` (Resend only sends from its verified domain) and reply mailbox `info@easyrender.ai`. Set production-only `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, independent random `EMAIL_TOKEN_SECRET` (32+ characters), `EMAIL_FROM`, `EMAIL_REPLY_TO`, and `EMAIL_LEGAL_IDENTITY` (actual legal name and postal address). `APP_URL` must be the canonical HTTPS origin; `CRON_SECRET` must be set. Values are never committed.
4. Configure `https://easyrender.ai/api/webhooks/email` for `email.delivered`, `email.bounced`, `email.complained`, `email.failed` and `email.suppressed` with the matching signing secret. Keep provider tracking disabled.
5. Deploy the additive schema and app through the normal PR merge/Vercel flow. Leave both `EMAIL_ONBOARDING_ENABLED=false` and `SERVICE_EMAIL_ENABLED=false` while setup is incomplete. Service email also requires an independent, stable random `SERVICE_EMAIL_ENCRYPTION_SECRET` (32+ characters). Add both new variables in Vercel and redeploy after changing environment variables. Preview/local deployments never send, even if a flag is set.
6. For an explicitly authorized launch test, set `EMAIL_ALLOWED_RECIPIENTS` to exact test addresses and enable the required flags in production. Educational test accounts must confirm voluntarily and be within 30 days of their first confirmation. Test service signup verification, recovery, a new ready/failed render, and the corresponding signed webhooks independently of marketing consent. Check opt-in, confirmation, actual inbox rendering, footer, preferences, one-click unsubscribe and webhook delivery. No live inbox test is implied by automated tests.
7. After sender/domain/webhook/read-back checks, remove the allowlist to serve only voluntarily confirmed accounts. Roll back each stream independently with `EMAIL_ONBOARDING_ENABLED=false` or `SERVICE_EMAIL_ENABLED=false`; keep unsubscribe endpoints operational.

The same sender identity must be included in plain text and HTML. Do not invent its postal address. Do not paste API credentials in issues, chat or logs.

## Production status (2026-11-16)

- Resend team `shipshitdev`, sending domain `send.easyrender.ai` (a subdomain, so root mail stays untouched), region eu-west-1, status verified. Open and click tracking are off, receiving is off on this domain (see [Customer replies](#customer-replies) for the separate receiving subdomain). Mail is sent from `Jorge Rodríguez <info@send.easyrender.ai>` with Reply-To `info@easyrender.ai`, so replies reach the team through Google Workspace (`info@` is a Google Group whose member is the lead's inbox).
- DNS in Route 53 is additive: `resend._domainkey.send` (DKIM TXT) and `rsend.send` and `send.send` CNAMEs to Resend, plus the root `_dmarc` (`v=DMARC1; p=none;`) that covers the subdomain. The apex MX, SPF and DKIM are Google Workspace's (`jorge@` and `info@` are Google Groups, `hello@` and `vincent@` are aliases); do not add Resend's receiving MX at the apex, it would replace Google's. Tighten DMARC only after checking real traffic.
- A sending-only API key scoped to `send.easyrender.ai` and the webhook for `https://easyrender.ai/api/webhooks/email` (the five events above) were created fresh. The key and signing secret exist only in Vercel production and the Resend dashboard.
- Vercel production has `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, `EMAIL_TOKEN_SECRET`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `EMAIL_LEGAL_IDENTITY` and `EMAIL_ONBOARDING_ENABLED=true`. `SERVICE_EMAIL_ENABLED` and `EMAIL_ALLOWED_RECIPIENTS` are unset.

## Monitoring and validation

Run `bun run preflight`. Integration tests require `TEST_DATABASE_URL` pointing to a disposable PostgreSQL with the current schema; they use fake HTTP transports and do not send email. Never set that variable to production. Inspect subscriber state, consent events and delivery states for test users after a controlled test, without exposing addresses or tokens in logs.

Monitor pending age, held/failed attempts, delivery vs acceptance, suppression and expiry. Pressure uses provider acceptance time when known, otherwise the conservative first-attempt time; a late accepted retry must not permit another educational message within 24 hours. Reconcile a held attempt in the provider dashboard before any manual decision; the app intentionally does not automatically issue a new idempotency key. Do not report a provider acceptance, click or generation as a useful reviewed result. Business experiments need an agreed observable outcome and cohort window; the copy has not demonstrated a conversion uplift yet.

Current implementation includes educational onboarding and the four service messages below. No newsletter broadcaster, promotional automation, historical-contact backfill or four additional language catalogues are included.

## Provider contract and remaining operational limits

The REST payload uses `from`, `to`, `reply_to`, `subject`, `text`, `html` and custom `headers`; the HTTP `Idempotency-Key` identifies one immutable outbox delivery. See [Resend send API](https://resend.com/docs/api-reference/emails/send-email). Raw body verification runs before JSON parsing, using the endpoint signing secret and Svix headers, as documented in [webhook verification](https://resend.com/docs/webhooks/verify-webhooks-requests).

[Failure events](https://resend.com/docs/webhooks/emails/failed) can represent sending/configuration/quota errors; they do not by themselves mean the subscriber withdrew consent. [Suppression events](https://resend.com/docs/webhooks/emails/suppressed) mean the provider blocked that email, so the local subscription remains suppressed pending an explicit operational review. Provider-side removal alone does not re-enable it.

- An accepted request does not prove inbox delivery or reading. A delivery webhook reports delivery to the recipient mail server, not the reader's attention.
- A receipt whose provider ID never reaches the outbox can remain unmatched. Preserve it for provider-dashboard reconciliation; do not guess a delivery from a similar subject or create another send automatically. Signed suppression can still stop a known attempted recipient during this race.
- A cron outage or sustained pause can miss a slot. Recovery intentionally does not replay elapsed slots or extend the 30-day window.
- Provider webhook retries are finite and endpoints can be disabled after repeated failures. Monitor webhook health and use authenticated provider replays after recovery; see [Resend retry behavior](https://resend.com/docs/webhooks/retries-and-replays).
- Keep `EMAIL_TOKEN_SECRET` stable while links remain in circulation. Rotating it currently invalidates previous confirmation and unsubscribe links; a planned rotation needs a compatible verification/key-retention strategy. Account-based unsubscribe remains available while sending is disabled.
- Provider receipts contain no recipient address or raw payload, but are retained without automatic pruning. Define an operational retention/reconciliation policy before deleting receipts or expanding volume.


## Service messages and account flows

`ServiceEmails` and `AuthService` contain service content and UI in all six languages. The messages are verification, password recovery, model ready, and model failed. They use a separate `ServiceEmailDelivery` outbox and flag, without educational consent, quiet hours or promotional frequency caps. Marketing unsubscribe never blocks these four; provider bounce/complaint/suppression blocks both streams by normalized address through `ServiceEmailSuppression` and subscription checks.

- Email/password signup queues verification when service mail is configured. Existing login and Google sign-in remain usable: email verification is not made mandatory. Google verification state is respected. A queue failure reports a generic error without exposing tokens or preventing an already-created account from signing in.
- Manual verification resend requires a signed-in user and that same account's address. Password recovery responds generically for known/unknown accounts; disabled service returns the same unavailable response before address lookup. Auth endpoints have explicit rate limits. A durable recipient/purpose limit admits at most three new verification or recovery deliveries per rolling hour across instances; duplicate requests do not consume another slot and rejecting an excess request preserves the last valid queued link. Recovery revokes existing sessions on success.
- Verification and recovery tokens last one hour. Links open `/verify-email` or `/reset-password`; opening them does not mutate state. A deliberate POST applies verification or a new password. Better Auth stores reset-token identifiers as hashes, preserving existing OAuth state storage. Account verification and educational confirmation remain separate actions.
- Auth email snapshots are AES-GCM encrypted at rest, with per-delivery associated data and a stable encryption secret; plaintext links are not retained in the outbox. Keep that secret stable: rotating it makes pending encrypted payloads unreadable and held for review. Ciphertext is cleared after provider acceptance or terminal cancellation/failure; provider reconciliation metadata remains.
- The same outbox carries the personal feedback emails, which have their own rules: see the next section.
- Render notices are inserted atomically with a new terminal render transition, only for the current verified owner. No historical scan or backfill occurs. Ready notices require a GLB; failures describe the status without inventing a refund. Private `/r/{id}` links still require account access. Render language follows the recorded Spanish landing path; otherwise it is English. There is no independent persisted account-language preference yet.
- Auth dispatch is attempted after the response; cron recovers interrupted work and processes render notices. Within each service batch auth goes first, then render notices, then feedback emails. Service claims use 90-second leases with ownership tokens, immutable payloads/provider keys, six attempts and a 23-hour upper retry limit; auth expiry is shorter and always wins. Provider acceptance is not delivery. In-flight requests cannot be recalled.
- `EMAIL_ALLOWED_RECIPIENTS` applies to both streams during controlled production testing. Sender, reply mailbox, legal identity, domain, API key and webhook secret are shared; education additionally uses `EMAIL_TOKEN_SECRET`. Disabling education does not disable service, and vice versa.

Token-bearing pages and endpoints are noindex/no-referrer/no-store and excluded from analytics/error-token telemetry. Automated integration tests use scratch PostgreSQL and fake provider transports. They verify real auth-to-encrypted-outbox-to-verification/recovery behavior, OAuth compatibility, render rollback/atomicity, webhook races and cross-stream suppression; they do not prove inbox rendering or production DNS/provider configuration. Production activation still requires the controlled inbox test above.

## Feedback emails

Seven personal emails signed by Jorge. Each wants one thing: a reply. Four ask a question; three are the
one second email that may follow three of them.

| Purpose                | Sent                                                   | Does not apply when, at send time                                                               |
| ---------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `preview_followup`     | 24 h after the account's first angle views             | they built a model, paid, subscribed or deleted the preview; or they have a `checkout_question` |
| `checkout_question`    | 24 h after the account opens a checkout (pack or plan) | they paid since then, or have an active subscription                                            |
| `first_model_question` | 48 h after the account's first finished 3D model       |                                                                                                 |
| `recommend_question`   | 9 days after that same model                           |                                                                                                 |
| `preview_second`       | 5 days after Resend accepted `preview_followup`        | they built a model, paid or subscribed; or they ever had a `checkout_question`                  |
| `checkout_second`      | 5 days after Resend accepted `checkout_question`       | they paid since the checkout behind the first question, or have an active subscription          |
| `first_model_second`   | 5 days after Resend accepted `first_model_question`    | they deleted that model                                                                         |

An account gets each one once for ever: the dedupe key is the purpose and the user id, and a
cancelled one is not planned again. "First model" means no other model of the account finished
before it, deleted ones included, so accounts that already had models are not written to. An email
more than 48 h late is dropped.

**The second email.** It is planned when Resend accepts the first one, not at the trigger, and only when
that first email carries the current `copyVersion`. `recommend_question` has none. An account gets one
second email for ever, of whichever pair comes first: when another one comes due after that, it is
cancelled. If planning it fails, the error is reported and the first email stays recorded as sent.

**A reply cancels the second email.** It does not leave when the person wrote to us after the first
one of its pair was attempted, whatever their follow-up status says now. This needs the setup in
[Customer replies](#customer-replies); until that is done nothing in the app reads the mailbox, and
only marking the customer as contacted stops the emails in this table.

All seven are on wherever `SERVICE_EMAIL_ENABLED` is. `FEEDBACK_EMAILS_ENABLED=false` turns off all but
the first. While they are off nothing is planned, and anything already planned is cancelled when it
comes due, so turning them back on never releases old ones. `preview_followup` depends only on
`SERVICE_EMAIL_ENABLED`, but one accepted while they are off gets no second email.

**Accounts from before the preview follow-up.** It is only planned when a preview finishes, so accounts
whose preview finished earlier, or in the old database, never got it. `/admin/customers` shows how many
there are, by language, and one confirmed click queues it for them
(`packages/core/src/admin-analytics/old-previews.ts`). Merging or deploying queues nothing. It counts
the same people the worker would write to: verified, a finished preview more than 24 h old, never a
`preview_followup` before, every check below, and not a team account (`ADMIN_EMAILS`,
`ANALYTICS_EXCLUDE_EMAILS`). They leave five per worker run, from the next run on, and each has 48 h
from its own time. `preview_second` follows as usual. `SERVICE_EMAIL_ENABLED=false` stops the ones still
queued; `FEEDBACK_EMAILS_ENABLED=false` only blocks the click and the second email.
Accounts copied from the old database signed up before the checkbox below existed and have no refusal
stored, so they are counted: whether to write to them is the owner's decision, made with that click.

Checked again right before sending, for all seven:

- The address is current, verified, allowed and not suppressed, and is not a shop's internal account.
- The person has not refused (`User.feedbackOptOutAt`) nor left the educational series.
- Nobody is already dealing with them: a `CustomerContact` marked `contacted` or `snoozed` stops it, and
  so does `to_contact` when they have written to us: that is a conversation waiting for our answer. A
  customer only flagged by hand as `to_contact` still gets them.
- At most one of the seven per account every 3 days. The next one waits, with its deadline moved by the
  same time. A lock on the user row makes this hold across concurrent workers.
- The follow-up sent before these rules promised no more emails like it. Deliveries built with the
  current texts carry a `copyVersion`; a sent `preview_followup` without one still binds us, and that
  account gets none of the others.

**Refusing them.** The sign-up form has an optional, unticked checkbox (LSSI art. 21.2) that covers both
email and Google sign-up. It is saved with the new account and no request can set it on an existing
one. An account created where that box is not shown (Google from the sign-in page, the mobile app) is
saved as refused, because the law asks to offer the choice when the address is collected; the admin
counts its cancelled emails as unsubscribed. Every feedback email has a signed link to `/email/feedback`, where a button does it without
signing in, and one-click headers (RFC 8058) that post to `/api/email/feedback`. Opening the link
changes nothing. The token is signed with a key derived from `SERVICE_EMAIL_ENCRYPTION_SECRET`, never
expires and is not interchangeable with the educational tokens; rotating that secret breaks the links
already sent. Refusing cancels what is planned. Account, security and model emails keep working.

**Look and sender.** `packages/core/src/mailing/feedback-template.ts` writes a plain letter: no logo, card,
button or image, the optional P.S. link, and a small footer with the reason, the refusal link and
the legal identity. They leave from `OUTREACH_EMAIL_FROM` with replies to `OUTREACH_EMAIL_REPLY_TO` when
both are valid, otherwise from the service sender. The piece is named from its photo when a model
can read it, and never stored.

## Customer replies

Replies go to `info@easyrender.ai`, a Google Group. One of its members is an address that Resend
receives, and Resend posts `email.received` to the webhook we already have. When the sender is a
customer, `packages/core/src/customer-replies.ts` stores the email in `CustomerReply`, Admin >
Customers shows "Replied" with its text, and the account becomes "To contact" (its note and last
contact date stay). The mailbox itself does not change: answer from there.

- **Who counts:** an account with that address, or someone who paid in Stripe without an account
  here. Team accounts (`ADMIN_EMAILS`, `ANALYTICS_EXCLUDE_EMAILS`), shops' internal accounts, our own
  domain (the group gets blind copies of what the admin sends) and everyone else are ignored, and
  nothing about them is stored or logged. Someone who answers from another address is not recognised.
- **What is kept:** date, subject and plain text (10,000 characters at most, without the quoted email
  when it is at the end). No HTML and no attachments. Deleting an account deletes its replies; those of
  a buyer without an account have to be deleted by hand, by `email`.
- **Automatic replies** (out of office) are ignored. That is read from the headers, so it needs the key.
- **Rewritten senders:** when the sender's domain has a strict DMARC policy the group replaces the
  From with its own address, and the real one is only in the headers. That needs the key too.
- **Without `RESEND_RECEIVING_API_KEY`** a reply is stored with its date and subject, and the admin says
  the text is in the mailbox. Automatic replies count as replies and rewritten senders are missed.
- **Failures:** if Resend or Stripe is down the webhook answers 503 and Resend sends it again. If Resend
  refuses the key, the reply is stored without text and the error is reported without any address.

### Setup, in order

1. Release the version with this code, so the table exists before the first event.
2. In Resend, add a new domain for receiving only, for example `inbox.easyrender.ai`, and turn on
   receiving. Leave `send.easyrender.ai` as it is.
3. In Route 53, add the records Resend shows for that subdomain, copying the MX value and priority from
   the Resend page. **Never add that MX at the apex**: it would take over Google Workspace's mail. Check
   that the record name ends in `inbox.easyrender.ai` before saving, and wait for Resend to verify it.
4. In Resend, edit the existing webhook (`https://easyrender.ai/api/webhooks/email`) and add the event
   `email.received`. Do not create another one: it would have a different signing secret.
5. In Resend, create an API key with full access; a sending-only key cannot read received email. Set it
   in Vercel, production only, as `RESEND_RECEIVING_API_KEY`, and redeploy. It can do anything in the
   Resend account, so keep it apart from `RESEND_API_KEY` and use it nowhere else.
6. In Google Admin, add an address on the new subdomain, for example `replies@inbox.easyrender.ai`, as
   a member of the `info@` group that receives every email. Keep the current member.

### Test

1. With an account that is not a team one, write to `info@easyrender.ai` from its address. The email
   reaches the usual inbox, and Admin > Customers shows "Replied" with the text and "To contact".
2. Write from an address without an account or a payment: it reaches the inbox and the admin shows nothing.
3. Send a customer an email from the admin: its blind copy must not show as a reply.
4. In Resend, the webhook's `email.received` attempts answer 200.

### Switch off

Remove the `@inbox.easyrender.ai` member from the group: Resend stops getting our mail at once.
Removing `email.received` from the webhook also stops it, but Resend keeps receiving the emails.
Neither changes the inbox or the replies already stored. From then on a new reply no longer cancels the
second email: mark the customer as contacted by hand.

## Email presentation

Service and educational emails (not the feedback emails) share `packages/core/src/mailing/template.ts`: a static PNG
of the existing brand mark, a readable easyrender wordmark, a short heading, an inline-styled
primary action and a restrained footer. The palette resolves the product tokens from
`DESIGN.md` because email clients cannot load the app stylesheet. Layout tables are presentational;
no JavaScript, web fonts, SVG embedding or recipient-specific image URLs are sent.
The PNG is served at `/email/brand-mark.png`; its editable source sits alongside it.

English and Spanish copy remains in the message catalogs. Service notices follow the action,
including expiry and unexpected-request advice. Educational stories retain their existing
segmentation and end with Jorge's signature, project action, preferences and unsubscribe links.
Plain-text alternatives include every action and service notice. Account emails have no marketing
unsubscribe headers. Sender, Reply-To, consent, timing and transport retries are unchanged.

Queued payloads are immutable snapshots: the new design applies to newly composed messages after
release. Do not rewrite pending deliveries or resend old account emails just to update styling.
No new environment variables are required. The logo inside the message does not configure the
mailbox's sender avatar.

Local Chromium checks cover 375px and 900px, both system color preferences and blocked images.
The template deliberately requests a light reading surface. Client-specific dark-mode inversion
and Outlook/Gmail inbox rendering still need an actual inbox check; browser screenshots are
previews, not proof of delivery. Examples: `docs/screenshots/branded-emails/`.
