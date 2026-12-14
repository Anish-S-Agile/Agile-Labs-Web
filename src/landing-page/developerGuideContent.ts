export interface GuideItem {
  slug: string;
  name: string;
  description: string;
}

export interface GuideCategory {
  title: string;
  items: GuideItem[];
}

export const guideCategories: GuideCategory[] = [
  {
    title: "Getting started",
    items: [
      { slug: "introduction", name: "Introduction", description: "Axpert apps across desktop, web and mobile" },
      { slug: "create-a-form", name: "Create a form", description: "Build your first data-entry form" },
      { slug: "create-fields", name: "Create fields", description: "Field types, properties and validation" },
      { slug: "form-design", name: "Form design", description: "Arrange DC layouts on a form" },
      { slug: "create-a-dc", name: "Create a DC", description: "Data containers and detail tables" },
    ],
  },
  {
    title: "Fields & data entry",
    items: [
      { slug: "drop-down-fields", name: "Drop-down fields", description: "Static, dynamic and dependent lookups" },
      { slug: "formulae-in-fields", name: "Formulae in fields", description: "Computed values and expressions" },
      { slug: "autogenerate-fields", name: "Autogenerate fields", description: "Sequence-based field values" },
      { slug: "table-fields", name: "Table fields", description: "Collection field type (CFT) grids" },
      { slug: "photos-image-fields", name: "Photos & image fields", description: "Capture and store images" },
      { slug: "file-upload", name: "File upload", description: "Attach files to records" },
      { slug: "calendar", name: "Calendar", description: "Date and scheduling fields" },
      { slug: "cards", name: "Cards", description: "Dashboard widgets" },
      { slug: "barcode-qr-scanner", name: "Barcode / QR scanner", description: "Scan-to-fill fields" },
    ],
  },
  {
    title: "Views & containers",
    items: [
      { slug: "grid-dc", name: "Grid DC", description: "Tabular data containers" },
      { slug: "tstruct-toolbars", name: "Tstruct toolbars", description: "Custom buttons on Tstructs" },
      { slug: "iviews", name: "Iviews", description: "Reports and list views" },
      { slug: "smartviews", name: "Smartviews", description: "Linked, hyperlinked views" },
      { slug: "fill-grid", name: "Fill grid", description: "Populate grids from SQL" },
      { slug: "active-list", name: "Active list", description: "Active list page structure" },
    ],
  },
  {
    title: "Automation & logic",
    items: [
      { slug: "rules", name: "Rules", description: "Business rule engine" },
      { slug: "scripts", name: "Scripts", description: "Server and client-side scripting" },
      { slug: "events", name: "Events", description: "Trigger actions on form load" },
      { slug: "process-engine", name: "Process engine (PEG)", description: "Workflow and task automation" },
      { slug: "notifications", name: "Notifications", description: "Alert users on key events" },
      { slug: "tracking-changes", name: "Tracking changes", description: "Audit trail and history" },
    ],
  },
  {
    title: "Data & integration",
    items: [
      { slug: "import-data", name: "Import data", description: "Bulk load records" },
      { slug: "export-data", name: "Export data", description: "Extract records to file" },
      { slug: "sql-in-fields", name: "SQL in fields", description: "Query-driven field values" },
      { slug: "genmaps", name: "Genmaps", description: "Post data between Tstructs" },
      { slug: "mdmaps", name: "MDmaps", description: "Update master-table fields" },
      { slug: "mem-db-console", name: "Mem DB console", description: "In-memory database (Redis)" },
      { slug: "axpert-apis", name: "Axpert APIs", description: "REST integration" },
      { slug: "html-plugin-development", name: "HTML plugin development", description: "Custom page plugins" },
    ],
  },
  {
    title: "Platform & administration",
    items: [
      { slug: "configuration-studio", name: "Configuration Studio", description: "Low-code app configuration" },
      { slug: "dev-options", name: "Dev options", description: "Control form/report visibility" },
      { slug: "global-settings", name: "Global settings", description: "ERP connection & business parameters" },
      { slug: "app-variables", name: "App variables", description: "Application-level parameters" },
      { slug: "application-properties", name: "Application properties", description: "Core app configuration" },
      { slug: "users-roles-responsibilities", name: "Users, roles & responsibilities", description: "Access control" },
      { slug: "axpert-utility", name: "Axpert Utility", description: "Utility menu tools" },
      { slug: "dashboard", name: "Dashboard", description: "Home dashboard" },
    ],
  },
];
