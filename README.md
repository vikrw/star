# Star - Nx Monorepo Workspace

This project is an Angular application managed with [Nx](https://nx.dev).

## Workspace Structure

- **`apps/ecom`**: The main Angular eCommerce application.
- **`packages/ui`**: A shared Angular UI library containing reusable components (`Modal`, `Button`, etc.).

## Development Server

To start the local development server for the `ecom` app:

```bash
nx serve ecom
# or
ng serve
```

Navigate to `http://localhost:4200/`.

## Generating Reusable Components

To create a new component inside the shared **UI Library** (`packages/ui`), use the following command:

```bash
# Example: Generating a 'Button' component
nx g @nx/angular:component packages/ui/src/lib/button/button --export
```

-   **Path**: `packages/ui/src/lib/<name>/<name>` ensures it goes into the correct folder.
-   **`--export`**: Automatically exports the component from `index.ts` so it can be used by apps.

## Running Tests

This workspace uses a hybrid testing approach for performance:

-   **Apps (`ecom`)**: Uses **Karma/Jasmine** (Legacy Angular default).
    ```bash
    nx test ecom
    ```
-   **Libraries (`ui`)**: Uses **Vitest** (Modern, fast default for Nx).
    ```bash
    nx test ui
    ```

## Building

To build the project:

```bash
nx build ecom
```

Artifacts will be stored in the `dist/` directory.
