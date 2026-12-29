# Redeploy the img folder

Normal pushes to `main` leave `dist/img/` on the `deploy` branch as it is. Follow these steps once to replace it with the current `img/` folder from `main`.

- [ ] Update the files in `img/`.
- [ ] In `.github/workflows/publish.yml`, turn on image publishing:
  - Add `cp -a img staging/dist/img` below `cp -a dist staging/dist`.
  - Remove the `clean-exclude` lines, so deleted images are removed too.
- [ ] Commit and push to `main`.
- [ ] Wait until the **Publish site** run in the **Actions** tab is green.
- [ ] Check that `dist/img/` on the `deploy` branch matches `img/`.
- [ ] In `.github/workflows/publish.yml`, turn image publishing off:
  - Remove `cp -a img staging/dist/img`.
  - Put back `clean-exclude`.
- [ ] Commit and push to `main`.

## Workflow settings

While image publishing is on:

```yaml
      - run: |
          mkdir staging
          cp -a dist staging/dist
          cp -a img staging/dist/img
          cp -a src/site/copy staging/copy

      - name: Publish dist to deploy
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: staging
          branch: deploy
          clean: true
          force: false
```

After it is turned off again:

```yaml
      - run: |
          mkdir staging
          cp -a dist staging/dist
          cp -a src/site/copy staging/copy

      - name: Publish dist to deploy
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: staging
          branch: deploy
          clean: true
          clean-exclude: |
            dist/img/
          force: false
```
