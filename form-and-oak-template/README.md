# Form & Oak — Multi-page website template

A complete fictional contemporary furniture and interior design company. Built with **plain HTML, CSS and JavaScript**, without React, Node dependencies, a build command, external fonts, a database or payment processing. All photography-style images are AI-generated and included locally as lightweight WebP files.

## Quick start

1. Extract the ZIP and open this folder in VS Code.
2. Run it through a local web server (recommended so browser storage reliably works between pages).
   - With VS Code's Live Server extension: right-click `index.html` and choose **Open with Live Server**.
   - Or, if Python is installed, open a terminal in this folder and run:
     ```sh
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`.
3. Navigate through the shop, a product, the basket and demo checkout. Try the design service and enquiry forms.

## Upload to GitHub and deploy on Vercel

1. Create a new repository on GitHub (private is fine if you prefer).
2. Upload the **contents of this folder**, including `index.html`, the CSS, JS and images directories, and `vercel.json`. The repository root should contain `index.html`, not a second outer folder. You may also use GitHub Desktop or Git CLI.
3. Commit the files.
4. In Vercel, import the repository as a new project and select the **Other** framework preset for a static site.
5. Leave the build command empty, set the output directory to `.` (the repository root) if prompted, and deploy. No installation step or environment variables are needed.
6. Vercel gives you a deployed URL. Updating your connected branch will redeploy your website.

The included `vercel.json` enables clean URLs; links in the HTML use explicit file extensions so they also work with simple local static servers. The template has no Vercel-specific runtime dependencies.

### Optional: Git commands
Run inside the extracted folder after creating an empty GitHub repository:
```sh
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Replace the example URL with your actual repository URL.

## Website structure

```
form-and-oak-template/
├── index.html          Homepage
├── shop.html           Product catalogue, filtering, sorting and search
├── product.html        Reusable dynamic product detail page
├── services.html       Design packages, booking simulation
├── about.html          Company story and design philosophy
├── contact.html        Enquiry simulation and expandable FAQs
├── basket.html         Shopping basket with quantity controls
├── checkout.html       Simulated order and confirmation
├── 404.html            Custom not-found page
├── css/
│   └── styles.css      Global design system and responsive layouts
├── js/
│   ├── data.js         Product catalogue and service packages
│   ├── components.js   Shared header, navigation and footer
│   ├── main.js         Shared basket state and reusable product cards
│   ├── shop-page.js    Catalogue filtering and sorting
│   ├── product-page.js Product details and add-to-basket
│   ├── services-page.js   Service selection and booking
│   ├── contact-page.js    Demo enquiry form
│   ├── basket-page.js     Basket controls and totals
│   └── checkout-page.js  Delivery selection and demo confirmation
├── images/            Seven local AI-generated WebP assets and a favicon
├── robots.txt         Search crawler advisory
├── vercel.json        Vercel static site clean URL settings
├── .gitignore
└── README.md
```

## Customise it for a new fictional company

| What to change | Where |
|---|---|
| Brand colours, fonts and spacing | Variables at the top of `css/styles.css` |
| Logo, shared navigation and footer | `js/components.js` |
| Products, prices, materials and dimensions | `js/data.js` |
| Service packages and pricing | `js/data.js` |
| Page content and headings | The respective HTML file |
| Images | `images/` (update the corresponding file references and alt text) |
| Page-specific behaviour | Relevant `js/*-page.js` file |
| Browser tab icon | `images/favicon.svg` |

### Add another product

Copy an entry in the `PRODUCTS` array in `js/data.js`, assign a unique ID, provide a name, category, price, image, alt text and other fields, then save. The catalogue and homepage update automatically and the product gets a detail page at `product.html?id=your-id`. If you introduce a new category, add a matching filter button on `shop.html`.

### Add another page

Copy an existing HTML page, change the title, description, `data-page` attribute and main content, then add its link to the shared navigation in `js/components.js`. All pages share the same stylesheet and JavaScript shell.

### Shared state

The basket uses browser `localStorage` with the key `form-and-oak-basket-v1`. It persists across pages and refreshes when local storage is permitted. Clearing site data resets it. Basket counts and prices are calculated dynamically from the product catalogue. When a demo order is placed, the basket clears. There are no real orders, accounts, emails, booking reservations or cross-device synchronisation.

## Demo safety

- The announcement and footer identify this as a fictional design concept.
- Checkout uses a fixed sample customer and address; there are no input fields for credit cards or real personal data.
- Booking and enquiry forms do not make network requests or store user-entered details.
- All product and service claims, prices, specifications and availability are illustrative.
- The website is static and generates no new server-side customer records. Hosting providers may still process standard web request logs.
- `noindex, nofollow` directives and `robots.txt` ask crawlers not to index the demo; **they are not access controls.** A public deployment may be viewed by anyone with the link. Configure hosting access controls separately if needed.
- Before converting this into a real store, add appropriate authentication, backend validation, payments, privacy and legal policies, plus comprehensive accessibility and security testing.

## AI-generated imagery

Generated for this project with the built-in image generation tool. Files are local so they don't depend on a third-party image host.

- `hero.webp`: wide editorial interior photograph of a warm, modern sitting room with a cream bouclé chair, walnut coffee table, olive sofa, ceramics and natural sunlight.
- `living-room.webp`, `luna-chair.webp`, `arc-table.webp`, `moss-lamp.webp`, `field-sofa.webp`, `studio.webp`: cropped from one generated six-tile photography contact sheet of a warm interior, studio product imagery and design worktable. Each tile was converted to WebP for convenient web use.

The visual direction is warm contemporary Scandinavian-inspired editorial photography, natural woods, textured textiles and olive accents; no real products or company imagery are represented.

## Verification

The project is buildless. JavaScript syntax, local HTML references, image assets, basket logic and catalogue data were checked in the workspace. The live browser preview environment was unavailable, so full visual and end-to-end browser verification still needs to be done once you open the template locally or deploy it.

You are free to use, adapt and rebrand this example as your own starting template.
