# Simulated visual defect evidence

This folder contains the `Expected`, `Actual`, and `Diff` screenshots produced by the controlled visual defect demo for VR05–VR08.

The demo applies temporary CSS changes inside the Playwright browser page only. It does not edit Mealie source files or update the approved baseline images. A failed screenshot assertion is expected in this demo because each page is intentionally changed.

| Test | Simulated change | Evidence |
| --- | --- | --- |
| VR05 | Shopping list content is hidden | [Expected](artifacts/visual-VR05-shopping-lists-chromium/VR05-shopping-lists-expected.png) · [Actual](artifacts/visual-VR05-shopping-lists-chromium/VR05-shopping-lists-actual.png) · [Diff](artifacts/visual-VR05-shopping-lists-chromium/VR05-shopping-lists-diff.png) |
| VR06 | Main page background color is changed | [Expected](artifacts/visual-VR06-profile-dashboard-chromium/VR06-profile-dashboard-expected.png) · [Actual](artifacts/visual-VR06-profile-dashboard-chromium/VR06-profile-dashboard-actual.png) · [Diff](artifacts/visual-VR06-profile-dashboard-chromium/VR06-profile-dashboard-diff.png) |
| VR07 | Main page is shifted 48 pixels to the right | [Expected](artifacts/visual-VR07-group-food-data-chromium/VR07-group-food-data-expected.png) · [Actual](artifacts/visual-VR07-group-food-data-chromium/VR07-group-food-data-actual.png) · [Diff](artifacts/visual-VR07-group-food-data-chromium/VR07-group-food-data-diff.png) |
| VR08 | Main page content is blurred | [Expected](artifacts/visual-VR08-meal-plan-settings-chromium/VR08-meal-plan-settings-expected.png) · [Actual](artifacts/visual-VR08-meal-plan-settings-chromium/VR08-meal-plan-settings-actual.png) · [Diff](artifacts/visual-VR08-meal-plan-settings-chromium/VR08-meal-plan-settings-diff.png) |

Run from the repository root:

```powershell
npm run test:visual:defects -- --headed
```

The command should report `Confirmed four simulated visual defects`. For each test, compare `Expected` (approved baseline) with `Actual` (new capture); `Diff` highlights changed pixels. These screenshots document simulated defects and are not evidence of defects in the unmodified Mealie application.
