fetch('https://royalprintworld.com/about-us/')
  .then(res => res.text())
  .then(html => {
    const urls = html.match(/https?:\/\/[^"']+\.(?:jpg|png|webp)/g);
    if(urls) {
      console.log(Array.from(new Set(urls)).filter(u => u.includes('about')));
    }
  });
