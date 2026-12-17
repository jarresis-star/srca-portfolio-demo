# Solomon Rise & Care Association | INTEX team portfolio

Interactive academic demonstration of the public website, administration dashboard and field application. This is not an operational nonprofit website. All operational records are fictional. Enter fictional details only.

## Explore

Serve this directory with a static HTTP server, for example `python -m http.server 8080 --bind 127.0.0.1` from inside the folder. Open http://127.0.0.1:8080/ and use the top navigation. No install, backend or account is required.

1. Submit a sample inquiry through **Partner with us**.
2. Choose **Admin**, enter the demo, open **Partnership requests**, select the inquiry and try the simulated AI draft. Accept or deny it.
3. In **Organization**, choose Mara Vale, edit her assigned projects and save.
4. Open **Field worker**, continue as Mara and choose one of her projects. Use the connection button to simulate going offline. Add a visit or business report and select sample photos. Answer the consent questions for each sample. To explore the minor consent path, choose Yes and supply fictional names.
5. Save, check **Sync**, then reconnect. In **Admin → Field submissions**, review the record. Approved photos with public permission appear on the project map. Withdraw consent using the approved filter to remove them.
6. Use **Reset Demo** or refresh. All application changes are held only in this tab's memory. A new tab starts a separate demonstration.

Authentication, codes, staff security status, GPS, offline sync and reply generation are simulations. CSV export is a preview. No email, upload, AI request or location lookup occurs. The original unconnected supporter and content management panels remain informational.

## Assets and privacy

The original team layouts, styles and brand assets are adapted for this project. The coastal school illustration was generated for the demonstration. The partner logo strip is placeholder artwork. The original map implementation credits the two illustrative stock photos to Pexels, [water pump](https://www.pexels.com/photo/diesel-water-pump-in-the-farm-28240873/) and [workshop tools](https://www.pexels.com/photo/variety-of-hand-tools-in-a-workshop-37792975/).

[Leaflet](vendor/leaflet/LICENSE) is bundled locally. The basemap requests HTTPS tiles from tile.openstreetmap.de, which receives normal network request metadata. Map attribution belongs to [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). If tiles fail, the local island controls and project data remain available.

## Static hosting

This directory is the complete site root for the separate `srca-portfolio-demo` repository. Keep the relative paths and .nojekyll file. Hash navigation supports project subpaths and browser refreshes.
