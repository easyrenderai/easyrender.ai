---

group: "line-sheet"
topic: stores
title: "Wholesale line sheet: free template and what to include"
description: "Free line sheet template in Excel, no email asked, plus the columns a wholesale buyer needs, a filled example, order terms and a 3D link for each piece."
date: 2026-12-29
updated: 2026-12-29
author: Jorge Rodríguez
authorType: person
keyword: "line sheet"
cta: "Choose the piece shops ask about most, upload its photo and check it from nine angles before you add a 3D link to your line sheet."
---

A line sheet is the document a maker sends to shops so they can place a wholesale order. It lists each product with its photo, SKU, finish, sizes, minimum quantity, lead time, wholesale price and recommended retail price, plus the order terms. Furniture and decor also need the packed size, the weight and the number of cartons.

![Illustration of a round wicker basket with two handles, the left half in natural woven willow and the right half in grey clay under a white wireframe mesh, on a dark background](/blog/illustrations/line-sheet/hero.webp "Illustration, not an Easy Render result: a wicker basket drawn half as finished willow and half as bare mesh, the kind of piece a decor maker lists for shops.")

[Download the free line sheet template for Excel (.xlsx)](/blog/files/line-sheet-template-en.xlsx), with no email to hand over. It has three tabs: line sheet, order terms and order form.

## What is a wholesale line sheet, and how does it differ from a catalog?

> **Line sheet:** a document that lists products with their wholesale prices, minimum quantities and order terms, so a shop can order from it without asking for anything else.

"Wholesale line sheet", "product line sheet" and "linesheet" are the same document.

| Document   | Question it answers                  | Wholesale price     | Send it when                          |
| ---------- | ------------------------------------ | ------------------- | ------------------------------------- |
| Line sheet | What can I order, and on what terms? | Yes                 | A shop is interested, or at a fair    |
| Catalog    | Why should I stock this brand?       | On a separate sheet | First contact, press, designers       |
| Price list | What does each SKU cost now?         | Yes                 | The shop already knows the collection |
| Order form | Which pieces and how many do I want? | Yes, with a total   | The shop is ready to order            |

The format comes from fashion. [Wikipedia still defines it](https://en.wikipedia.org/wiki/Line_sheet) as a garment and fashion industry sheet, with a size range and perhaps a fabric swatch.

In December 2026 we compared seven English-language guides: Brandboom, Wholesale In a Box, Erplain, CandleScience, ApparelMagic, RepSpark and FemFounded. Only [CandleScience's](https://www.candlescience.com/how-to-create-a-wholesale-line-sheet-for-your-candle-or-soap-business/) asks for each product's dimensions and net weight, and none asks for carton sizes.

## What should a line sheet include for each product?

Use one row for each piece and finish a shop can buy. An oak side table and the same table in walnut are two rows, with two SKUs and two photos.

A chair with 40 fabrics would fill 40 rows. Group the fabrics by price, use one row and one SKU per price group, and let the shop write the fabric code in the order form.

![The rows and columns of the template's Line sheet tab: a header row and several product rows marked EXAMPLE](/blog/figures/line-sheet/template-rows-en.webp "The first columns of the template's Line sheet tab, drawn from the same rows as the file. Every row marked EXAMPLE is invented, prices included: delete them before you send yours.")

These are the columns, with one example row filled in. The piece, its SKU and the prices are invented.

| Column                     | What to write                                  | Example row                         |
| -------------------------- | ---------------------------------------------- | ----------------------------------- |
| Status                     | Active, last units or discontinued             | EXAMPLE                             |
| Photo                      | The finish in this row, on a plain background  | Three-quarter view                  |
| SKU                        | One per finish or price group, never reused    | `EX-ST45-OAK`                       |
| Product name               | The same name as on your invoice               | Example side table 45               |
| Collection (optional)      | Family or season                               | Example collection                  |
| Material and finish        | Material, treatment and swatch code            | Solid oak, matt oil, finish O1      |
| Assembled W, D, H (cm)     | Three columns, always in that order            | 45, 45, 50                          |
| Net weight (kg)            | The piece without packaging                    | 6.9                                 |
| Assembly                   | Assembled or flat-packed                       | Flat-packed                         |
| Cartons per unit           | How many boxes one piece ships in              | 1                                   |
| Packed W, D, H (cm)        | Three columns, one line for each carton        | 52, 52, 18                          |
| Gross weight (kg)          | Each closed carton on the scale                | 8.4                                 |
| Packed volume (m³)         | Packed W × D × H ÷ 1,000,000                   | 0.049                               |
| Case pack                  | Units sold together                            | 1                                   |
| MOQ                        | Minimum units of this SKU                      | 4                                   |
| Lead time                  | Working days, and what starts the count        | 20 working days from deposit        |
| Wholesale price            | Per unit, without VAT or freight               | €92.00                              |
| Recommended retail price   | Per unit, VAT in or out; called MSRP in the US | €219.00 incl. VAT                   |
| 3D and AR page             | A short link, shown as a QR code in the PDF    | `https://example.com/p/EX-ST45-OAK` |
| Country of origin (export) | Where the piece was made                       | Spain                               |
| HS code (export)           | Customs code for the type of product           | 9403.60                             |
| GTIN (optional)            | Only if the piece already has a barcode number | Empty                               |
| Notes (optional)           | Care, spare parts, indoor or outdoor use       | Indoor use                          |

Origin and HS code matter only when goods cross a customs border. The example uses [9403.60, other wooden furniture](https://www.trade-tariff.service.gov.uk/subheadings/9403600000-80); chairs and sofas fall under another heading, 9401.

The SKU has to match everywhere: order, carton label and invoice. It can also tie this file to [the table behind an automated 3D catalog](/learn/n8n-batch-3d-catalog).

## Which sizes and weights does a furniture buyer need?

Two sets. The assembled size tells the shop where the piece can stand. The packed size decides the freight and the stockroom space.

![A round wooden side table standing assembled next to its flat, closed cardboard carton](/blog/figures/line-sheet/assembled-and-packed.webp "Assembled and packed: the round side table, a Blender render of an Easy Render model, next to the flat carton it could ship in. A line sheet gives the size of both.")

Measure the finished product, not the drawing:

1. **Assembled.** Width, depth and height at the widest points, handles and feet included.
2. **Packed.** The outside of the closed, taped carton, at its widest point. Filling makes the sides bulge.
3. **Weight.** Weigh the piece bare, then each closed carton.
4. **Several cartons.** Add one line per carton under the same SKU, with its own size and weight. Leave the price and the MOQ empty on the second line, so the piece is priced once.

The example table fills 52 × 52 × 18 ÷ 1,000,000 = 0.048672 m³ when packed, shown as 0.049. Standing assembled it takes 45 × 45 × 50 ÷ 1,000,000 = 0.101 m³, about twice as much. A carrier given the assembled size quotes for double the volume.

In US less-than-truckload freight, [the NMFC classification](https://www.nmfta.org/nmfc/) puts goods in a class from 50 to 500 according to density, handling, stowability and liability. Density comes from the packed volume and the gross weight.

The shop will show both sizes on its own site. [What to include on a furniture product page](/learn/furniture-product-page-best-practices) covers how to present them.

## How do you work out the minimum order and the shop's margin?

With the invented row above:

- **Minimum for the SKU:** 4 units × €92 = €368.
- **Freight for that minimum:** 4 cartons, 33.6 kg and 0.195 m³.
- **Against a €500 opening order:** €368 falls short. A shop that wants only this table needs 6 units, or €552.

The margin is easy to get wrong. [Brandboom's guide](https://www.brandboom.com/resources/how-to-make-a-line-sheet) describes it as recommended price minus wholesale. That works only if both prices treat tax the same way, and in Europe the recommended price usually includes VAT while the wholesale price does not.

With VAT at 21%, €219 ÷ 1.21 = €180.99. The shop's gross margin is (180.99 − 92) ÷ 180.99 = 49%, before freight. Skip the VAT step and the same row appears to give 58%.

## How do you write the order terms?

Put them on the first or last page, always in the same place. The Order terms tab holds this list, with invented wording.

| Term                      | What to decide                              | Example wording                                                                                            |
| ------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Validity                  | First and last day of these prices          | 1 February to 31 July                                                                                      |
| Currency, VAT and freight | One currency, and what the price leaves out | EUR, prices exclude VAT and freight                                                                        |
| Opening order             | Minimum for the first order                 | €500                                                                                                       |
| Reorder                   | Minimum after that                          | €250                                                                                                       |
| Payment                   | Deposit, balance and method                 | 50% deposit, balance before dispatch                                                                       |
| Price basis               | Rule, exact place and edition               | FCA Example Studio, Valencia, Incoterms 2020                                                               |
| Freight                   | What a delivered price costs                | Delivered (DAP) price quoted per order                                                                     |
| Lead time                 | The event that starts the count             | On receipt of deposit                                                                                      |
| Damage                    | What to note, deadline and proof            | Visible damage noted on the delivery note before signing; hidden damage within 5 working days, with photos |
| Returns                   | What you take back                          | Faulty or wrong items                                                                                      |
| Manufacturer              | Name, postal address and email              | Example Studio, address, email                                                                             |
| How to order              | One channel                                 | Reply with the order form                                                                                  |
| Contact                   | The person who answers                      | Name, email, phone                                                                                         |

**Use one price basis for the whole sheet.** Here €92 is the price at the maker's door in Valencia, without VAT or freight. Mix in a few delivered prices and the shop can no longer compare two pieces.

**Damage has two deadlines.** For international road transport, [Article 30 of the CMR convention](https://www.irishstatutebook.ie/eli/1990/act/13/schedule/enacted/en/html) expects visible damage to be reported to the carrier by the moment of delivery. Hidden damage goes in writing within seven days, not counting Sundays and public holidays. Ask the shop to tell you sooner than that.

Who claims depends on the rule you sell under. With FCA the goods travel at the shop's risk, so it claims from its own carrier; with DAP the risk is yours until they arrive.

Five EU rules touch a line sheet too. These are pointers to the texts, not legal advice.

- **Payment.** The [Late Payment Directive](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32011L0007) limits the payment period you agree when you sell on credit to 60 calendar days, unless both businesses expressly agree otherwise and it is not grossly unfair to the creditor. National law can be stricter.
- **VAT number.** For a sale to a business in another EU country, [the EU's guide to cross-border VAT](https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm) says not to charge VAT if the goods are sent to that country and the customer has a valid EU VAT number, with some exceptions. The order form has a box for the number. Keep the transport documents as proof, and ask for the shop's written confirmation of arrival when it collects.
- **Retail price.** Write "recommended". Under [Regulation 2022/720](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32022R0720) a supplier may recommend a price or set a maximum, provided pressure or incentives do not turn it into a fixed or minimum one.
- **Manufacturer.** A shop selling online must show the maker's name, postal and electronic address, a picture, the product identification and any safety warnings under [Article 19 of Regulation 2023/988](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R0988). Makers outside the EU add their EU responsible person.
- **Wood.** The [EU Deforestation Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02023R1115-20260918) applies to new wooden furniture from 30 December 2026, small makers included. The shop must keep your name, postal address and email. If you are the operator, because you put on the EU market a piece whose wood no due diligence statement covers yet, it also needs your reference number.

If all your wood already carries a due diligence statement, you are a downstream operator and have no number of your own to pass on. For wooden seats, small operators established by the end of 2024 have until 30 June 2027.

### How does the order form work?

The shop picks a SKU, then types the finish or fabric code and the units. The form looks up the MOQ and the wholesale price, totals the line and the order, and adds up cartons, kilos and cubic metres for the freight quote.

It flags a line below its MOQ and an order below the opening or reorder minimum. Units of one SKU count together, so a shop can split its minimum across several fabrics. Clear the form's two example lines before you delete the example products, or they will show "SKU not found".

## Who pays for delivery: EXW, FCA, DAP or DDP?

The [ICC's Incoterms 2020 page](https://iccwbo.org/business-solutions/incoterms-rules/) defines all four. On your sheet, name the rule, the exact place and the edition.

![Who does each of six steps, the maker or the shop, under EXW, FCA, DAP and DDP: packing, loading, export clearance, transport, import clearance and unloading](diagram:delivery-terms-handover "Diagram: how far the maker's part goes under each rule. EXW stops at the packed goods, FCA adds loading and export, DAP adds transport and DDP adds import. Unloading is always the shop's.")

| Rule | Transport and its risk                 | Export clearance | Import clearance | Use it when                                 |
| ---- | -------------------------------------- | ---------------- | ---------------- | ------------------------------------------- |
| EXW  | Shop, loading included                 | Shop             | Shop             | A shop in your own country collects         |
| FCA  | Shop, once you have loaded its vehicle | Maker            | Shop             | You need one basis for every list price     |
| DAP  | Maker, up to the named place           | Maker            | Shop             | The shop asks for a delivered price         |
| DDP  | Maker, up to the named place           | Maker            | Maker            | You can clear imports in the shop's country |

Between two EU countries there is no customs clearance, so only the transport column applies.

For list prices we would use FCA with your own address. An [ICC Academy article on EXW and DDP](https://academy.iccwbo.org/incoterms/article/incoterms-2020-exw-or-ddp/) advises traders to consider it instead of EXW where possible, because EXW leaves loading and export formalities to the buyer. It makes the same case for DAP over DDP, since import formalities abroad are hard on small sellers.

Under DAP and DDP, the shop unloads. Settle it before a 60 kg sideboard arrives, and write "tail lift included" or "two people needed to unload" next to the rule.

## How do you make a line sheet PDF from the Excel template?

**To send it this week,** delete the example rows, select from the header down to your last filled row and print that selection to PDF, with the page set wide. Print the Order terms tab as a second PDF and send both. That is enough for a shop that already knows you.

**For product cards,** use a layout program with data merge that can place several records on one page, such as Adobe InDesign. You draw one card, link each field to a column, and the program fills a card per row. When a price changes, edit the spreadsheet and merge again.

Merge from a copy of the sheet with one row per piece, and move the second carton's size and weight into extra columns on that row. InDesign reads CSV or text files, so save that copy as CSV.

Pictures placed inside a spreadsheet do not travel with the data. Save each photo as its own file, write its path in the photo column and start that column's header with `@`, which tells InDesign to load an image. If Excel rejects the header, type an apostrophe first: `'@Photo`.

Lay out the cards like this:

1. **Set the page.** A4 portrait for Europe, Letter for the US.
2. **Place four to six products per page.** [Wholesale In a Box](https://www.wholesaleinabox.com/growingsteadyblog/wholesale-line-sheet-101-guide) and Brandboom both give that range. Choose four for furniture, because two sets of sizes need room, and six for small decor.
3. **Repeat one card.** Photo, name and SKU, finish, assembled size, packed size, minimum, lead time, both prices, QR code.
4. **Match the photos.** Same angle, same light, same margin around the piece: [how to photograph furniture](/learn/furniture-photography) shows how to repeat a setup for every finish. A photo printed 80 mm wide needs about 945 pixels at 300 dpi.
5. **Export twice.** Full resolution for print, and a lighter copy for email. Wholesale In a Box suggests 2 to 5 MB for attachments.
6. **Sign and date every page.** Brand, contact, validity and page number in the footer, and a file name such as `brand-line-sheet-EUR-2027-02.pdf`.
7. **Read it on a phone.** If the smallest price needs zooming, the type is too small.

![One product card from a line sheet with six labelled zones: photo, identification, assembled size, packed size, prices with minimum and lead time, and QR code](diagram:line-sheet-anatomy "Diagram: the six zones of a product card. Assembled and packed size each get their own zone, so nobody quotes freight from the wrong one.")

![Wholesale line sheet example, one A4 page with four product cards: a round wooden side table, a dining table, a vase and a swivel chair, each with sizes, prices and a QR code](/blog/figures/line-sheet/sample-page-en.webp "A sample page laid out with the template's data. The brand, codes, sizes and prices are invented; the four pieces are Blender renders of Easy Render models.")

Send the PDF to present the collection, and the spreadsheet to shops that load SKUs into their own system.

## How do you add a 3D and AR view to each piece?

A link on each card lets the buyer turn the piece, see the back and place it in the shop with a phone. Start with the three pieces shops ask about most.

1. **Get the model.** With Easy Render you upload one product photo and check its nine-angle sheet with a free account, no card. You spend {{renderCredits}} credits only when you build the model. Or pick another of the [five ways to make a 3D model](/learn/how-to-make-a-3d-model).
2. **Add the size.** Enter the piece's width, depth or height in the model's Size tab, and the AR view and the 3D files (GLB and USDZ) use it. Use the assembled size.
3. **Open the page.** Models are private by default. Turn on "Show in public gallery" and anyone who scans can see the piece, so wait until launch day with an unreleased collection. Models made through a connected store integration are shared by link instead, without appearing in the gallery.
4. **Use your own short address.** Point `/p/EX-ST45-OAK` on your domain to the model page. If the page moves, change the redirect and every PDF already sent keeps working.
5. **Make one QR code per SKU.** Any generator works if it exports SVG or PDF, which stay sharp at every size. Print one page and scan every code with a phone that is not signed in.
6. **Add the link too.** In a PDF read on a phone there is nothing to scan with. Make the code clickable and write "See it in 3D" beside it.

Give the printed code at least 20 mm. We generated one for the example address, 33 characters long, at error correction level M: 29 × 29 modules, each 0.69 mm wide at that size. A 108-character address with campaign tags needed 45 × 45, which cuts each module to 0.44 mm.

[DENSO WAVE, the company behind the QR code](https://www.qrcode.com/en/howto/code.html), asks for a clear margin of four modules on every side. For our example, that is a white square of 25.5 mm. Which colours and papers work, and how to test a print before the run, is in [our guide to QR codes that open AR](/learn/ar-qr-code).

[How AR works for furniture](/learn/augmented-reality-furniture) explains what the buyer sees on an iPhone or an Android phone. The same models also serve [3D product pages for online stores](/ecommerce).

## What goes wrong with line sheets, and how do you fix it?

| Symptom                                   | Cause                                            | Fix                                                                              |
| ----------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------- |
| "Is that price with VAT?"                 | Two prices with no label                         | Headers that say "Wholesale, ex VAT and freight" and "Recommended, incl. VAT"    |
| The shop expected free delivery           | No price basis on the sheet                      | "FCA" and your address in the terms, delivered price quoted apart                |
| Freight costs more than you quoted        | Carton sizes guessed, or a carton missing        | Measure and weigh each closed carton, one line per carton                        |
| The wrong finish arrives                  | One SKU for several finishes, or no fabric code  | One SKU per finish or price group, and the fabric code on the order              |
| An order comes in at last season's prices | No validity on the PDF                           | Dates in every footer and in the file name                                       |
| A shop orders one unit                    | The minimum appears only in the terms            | MOQ on the card, order minimum on the form                                       |
| An argument about a late delivery         | "4 weeks" with no starting point                 | Say whether it counts from deposit, confirmation or a season date                |
| The driver will not unload                | Nobody agreed who does it                        | Unloading written next to the delivery term                                      |
| The QR code opens an error page           | The model is still private, or its address moved | Turn on "Show in public gallery", use your own redirect, test without signing in |

## How do you know your line sheet works?

Count these three by season or by fair:

1. **Questions before the first order.** Tag each one: size, freight, lead time, minimum, price. A tag that keeps coming back names the missing column.
2. **Orders you had to correct.** Wrong SKU, finish or price, divided by all orders received.
3. **Visits per SKU.** They count only if your redirect service or your web analytics records them; check that before the fair. Compare them with the units ordered.

## FAQ

### Is a line sheet the same as a catalog?

No, although some brands use the words interchangeably. A catalog presents the collection, while a line sheet lists what a shop can order, with SKUs, wholesale prices, minimums and terms. Small makers often join them in one PDF: the brand first, then the product cards, then the terms.

### Should wholesale prices include VAT?

In Europe, quote wholesale prices without VAT and say so in the column header, because the tax treatment depends on where the buyer is. The recommended retail price is normally shown with VAT, since that is what the final customer pays. Label both, or the shop will compare two figures that do not match.

### How do I make a line sheet in Excel?

Start from the template on this page. Clear the example lines in the order form, delete the rows marked EXAMPLE, fill in one row per piece and finish, and replace the invented wording in the Order terms tab. Then order one of your own SKUs in the form and check the price, the minimum and the cartons.

### How often should I update a line sheet?

Update it whenever a price, a finish or a lead time changes, and at least once per season. Put an end date on the prices so an old copy expires by itself. Change the spreadsheet first, export a new PDF with the date in its name, and tell shops which version it replaces.

### Can I use one line sheet for several countries?

Use one master spreadsheet and a separate PDF for each market. Currency, tax wording and paper size change, a recommended price that includes VAT moves with each rate, and US buyers expect inches and pounds. Keep the SKUs identical in every version, so any order points to the same piece.
