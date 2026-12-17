# App Store badges

Apple's own "Download on the App Store" and "Download on the Mac App Store" badges, black, in English and Japanese,
as made by [Apple's Marketing Tools](https://toolbox.marketingtools.apple.com/app-store/). They are not altered: do not
recolour, resize below 40 px high, animate or translate them, and keep a quarter of their height clear around them. See
Apple's [Marketing Resources and Identity Guidelines](https://developer.apple.com/app-store/marketing/guidelines/).

To fetch them again:

```bash
for store in app-store mac-app-store; do for pair in en:en-us ja:ja-jp; do
  curl -sSL -o "${store}-${pair%%:*}.svg" "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-${store}/black/${pair#*:}?size=250x83&output=svg"
done; done
```
