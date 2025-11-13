const puppeteer = require('puppeteer');
const fs = require('fs');
const cheerio = require('cheerio');

const app = require('express')();

const PORT = 3000;

async function scrapeDevfolio() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('https://devfolio.co/hackathons', { waitUntil: 'networkidle2', timeout: 60000 });

  const html = await page.content();
  const $ = cheerio.load(html);
  const hackathons = [];

  $('div[class*="HackathonCard__Card-"]').each((i, element) => {
    const $el = $(element);

    const title = $el.find('h3[class*="HackathonCard__Title-"]').text().trim();
    const link = $el.find('a').attr('href');
    const fullLink = link ? (link.startsWith('http') ? link : `https://devfolio.co${link}`) : '';
    const date = $el.find('div[class*="HackathonCard__Date-"]').text().trim();

    const themes = [];
    $el.find('div[class*="Tags__Pill-"]').each((i, tag) => {
      themes.push($(tag).text().trim());
    });
    const theme = themes.join(', ');

    if (title && fullLink) {
      hackathons.push({
        title,
        date,
        link: fullLink,
        theme: theme || 'No Restrictions'
      });
    }
  });

  await browser.close();
  return hackathons;
}

app.get('/', (req, res) => {
  console.log('Starting Devfolio scraper...');
  scrapeDevfolio()
    .then(hackathons => {
      const uniqueHackathons = hackathons.filter((hackathon, index, self) =>
        index === self.findIndex(h => h.title === hackathon.title)
      );
      
      fs.writeFileSync('hackathons.json', JSON.stringify(uniqueHackathons, null, 2));
      console.log(`Successfully scraped ${uniqueHackathons.length} hackathons!`);
      res.json({ message: 'Scraping complete', count: uniqueHackathons.length, hackathons: uniqueHackathons });
    })
    .catch(err => {
      console.error('Scraping failed:', err);
      res.status(500).json({ error: err.message });
    });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
