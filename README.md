# Dynamic Text Generator

A small static web application for the Azure Static Web Apps exercise. Users can enter text, choose a font size and font family, select text/background colors, and generate a preview.

## Project files

- `index.html` — page structure and form
- `style.css` — responsive styling
- `script.js` — preview behavior

There is no build step and no backend API in this version. The exercise handout describes Azure Functions as an optional API integration, but does not provide a function implementation. This project completes the static front-end portion.

## Run locally

1. Extract this folder.
2. Open `index.html` in a browser.

For a local development server, open a terminal in this folder and run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deploy to Azure Static Web Apps using GitHub

1. Create a new GitHub repository, for example `azure-dynamic-text-generator`.
2. Upload **all three app files** (`index.html`, `style.css`, `script.js`) to the repository root.
3. Open the Azure Portal: https://portal.azure.com
4. Search for **Static Web Apps** and choose **Create**.
5. On the Basics tab:
   - Select your subscription.
   - Create/select a resource group.
   - Enter a globally unique Static Web App name.
   - Choose **Free** for this exercise.
   - Select a region if the portal offers one.
6. Under Deployment details, choose **GitHub**, authorize it, and select your organization, repository, and branch (usually `main`).
7. In Build Details, use:
   - Build Presets: **Custom** (if asked)
   - App location: `/`
   - API location: leave blank
   - Output location: leave blank
8. Select **Review + create**, then **Create**.
9. Azure creates a GitHub Actions workflow. Open the repository's **Actions** tab and wait for the deployment workflow to finish successfully.
10. Return to the Static Web App resource in Azure and open its **URL / Default domain**.

## Updating the deployed app

Edit the files and push/commit the changes to the connected GitHub branch. GitHub Actions automatically runs another deployment.

## Optional extension: Azure Functions

The handout mentions connecting an Azure Functions backend through an API folder (for example `/api`). The current text generator does not need a backend because all preview operations happen in the browser. Add an Azure Functions project only if your instructor requires an API demonstration.
