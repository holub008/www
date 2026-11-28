# www

My personal site

# About

The site deploys as static files to S3. No server or browser JavaScript is
required. Eleventy copies the legacy `public/` directory verbatim into
`dist/` and generates Markdown pages from `content/` (where content is drafted from 2026 onwards).

## Local development

Use Node.js 18 or newer:

```sh
npm ci
npm start
```

Visit http://localhost:8080. Edits rebuild automatically.

## Deploy to S3

See [this guide](https://docs.aws.amazon.com/AmazonS3/latest/dev/website-hosting-custom-domain-walkthrough.html) to set up a bucket for web hosting.

Build, then sync the generated `dist/` directory:

```sh
alias push_site='(cd ~/www && npm run build && aws s3 sync --acl public-read --exclude ".*" --delete dist/ s3://kholub.com)'
```
