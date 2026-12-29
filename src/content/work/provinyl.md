---
title: ProVinyl
description: I was tired of how Discogs organized and displayed my records, so I built my own app for it.
cover: provinyl/collection-page.jpg
coverAlt: My public ProVinyl page, with a row of album covers across the top, 733 records, my recently played albums and a photo of my turntable setup
order: 1
links:
  - label: provinyl.io
    href: https://provinyl.io
  - label: App Store
    href: https://apps.apple.com/us/app/provinyl/id6779734057
demo:
  type: link
  heading: Dig through my records
  text: This is my actual collection. Click around, see what I’ve been playing and check out my setup.
  href: https://provinyl.io/u/JonesyLouis
  label: Open my collection
gallery:
  - src: provinyl/collection-page.jpg
    alt: My public ProVinyl page, showing album covers, 733 records, recently played albums and a photo of my turntable and speakers
    caption: 'My collection page'
  - src: provinyl/records.jpg
    alt: A grid of album covers from my collection with genre filters for funk and soul, hip hop, jazz and electronic along the top
    caption: 'Records by genre'
  - src: provinyl/record-detail.jpg
    alt: The detail panel for a Madlib record, with its rating, streaming links, lowest price and tracklist
    caption: 'Record details'
---

I made ProVinyl because I was tired of how Discogs organized and displayed my
records. There was no way to log what I played, showcase my setup, get deeper
analytics or view the collections my friends have. So I built an app that does
all of that.

You sign in with your Discogs account and your records come with you. From
there you can log your spins, grade the condition, see what your collection is
worth and share a page like mine.

## The hard part

Dealing with how the Discogs API rate limits. I previously built a local only
version of the app during COVID, and back then the API would rate limit based on
the user. Between then and now, they started rate limiting based on the API. So
for a while, users with large collections would run into a rate limiting error
when syncing.
