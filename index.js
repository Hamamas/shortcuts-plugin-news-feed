// Gives the newest headlines of a site's feed. Give it another link with a variable called Feed.
import Parser from 'rss-parser'

const link = vars['Feed'] || 'https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9'
const feed = await new Parser({ timeout: 20000 }).parseURL(link)

app.set('Feed Title', feed.title)
app.set('Newest Link', feed.items[0]?.link)
app.result(feed.items.slice(0, 5).map(i => '• ' + i.title).join('\n'))
