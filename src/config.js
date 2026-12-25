// Change your links here. Keep the quote marks around each link.

// Paste your Apps Script web app link here (only once)
const LINK_SERVICE_URL = 'https://script.google.com/macros/s/AKfycbzuZ4wJCb1m5rykxpiGlRmd8szdC2UGbpUPlnwCqEikAd2IQG4yep1L5N5sdnLjwcsegg/exec'

// Used by every join button. This is the backup link,
// replaced by the link from your Drive file when the site loads.
export let JOIN_FORM_URL = 'https://forms.gle/THjuzK9RWvnuoJm37'

if (LINK_SERVICE_URL) {
  fetch(LINK_SERVICE_URL)
    .then((res) => res.json())
    .then((data) => { if (data.url) JOIN_FORM_URL = data.url })
    .catch((err) => console.error('Could not load join link', err))
}

// "For Members" sub menu
export const MEMBER_LINKS = [
  { label: 'PR Access', url: 'https://leosofuop.github.io/Share/User/Submit.html' },
]
