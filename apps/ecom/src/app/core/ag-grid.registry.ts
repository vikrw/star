import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

let isRegistered = false;

export function registerAgGridModules() {
    if (!isRegistered) {
        ModuleRegistry.registerModules([AllCommunityModule]);
        isRegistered = true;
    }
}
