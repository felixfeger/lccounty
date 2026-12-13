# County of Lego City
Static site, no build step. Upload this folder to Cloudflare Pages (clean URLs and root paths need a web server).

```
lccounty/
├── index.html          /
├── government.html     /government  (Board, Executive, Clerk, Assessor, Counsel)
├── services.html       /services    (Health, Social, Works, Parks, Animals)
├── fire.html           /fire        (About, Operations, Stations, Lifeguard, Prevention, Join)
├── sheriff/
│   ├── home.html       /sheriff/home
│   ├── about.html      /sheriff/about
│   ├── stations.html   /sheriff/stations
│   ├── divisions.html  /sheriff/divisions
│   ├── services.html   /sheriff/services
│   └── careers.html    /sheriff/careers
├── 404.html
├── style.css           shared styles (green/gold theme for Sheriff)
├── app.js              tabs, linkable as page#section
├── logo.png
├── _redirects
└── README.md
```
