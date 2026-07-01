/* Account Case Workspace — editable config (no build step) */

const POSITIONING_COPY =
  "Turgon lead offer: governed lakehouse + catalog + governance, built AND run. We work the data substrate — map / clean / govern / reconcile. Not runtime, SRE, or agent ops.";

const DATA_FLOW_LAYERS = [
  { id: "source_systems", label: "Source Systems", sublabel: "CRMs · ERPs · product DBs · event streams · SaaS · IoT", turgonLead: false, gapPriority: 3 },
  { id: "ingestion", label: "Ingestion / Integration", sublabel: "Fivetran · Airbyte · Matillion · Informatica · Talend · dbt", turgonLead: false, gapPriority: 4 },
  { id: "platform", label: "Storage & Compute — Data Platform", sublabel: "Snowflake · Databricks · Fabric · BigQuery · Redshift", turgonLead: false, gapPriority: 5 },
  { id: "lakehouse_storage", label: "Lakehouse Storage (medallion)", sublabel: "Delta · Iceberg · Hudi · S3 · ADLS · GCS", turgonLead: true, gapPriority: 2 },
  { id: "semantic_layer", label: "Semantic Layer", sublabel: "dbt SL · Cube · AtScale · LookML", turgonLead: false, gapPriority: 6 },
  { id: "catalog_governance", label: "Catalog & Governance", sublabel: "Alation · Collibra · Atlan · Purview", turgonLead: true, gapPriority: 0 },
  { id: "data_quality", label: "Quality & Observability", sublabel: "Monte Carlo · Great Expectations · Soda", turgonLead: false, gapPriority: 1 },
  { id: "bi_viz", label: "BI / Visualization", sublabel: "Tableau · Power BI · Looker", turgonLead: false, gapPriority: 7 },
  { id: "ml_ai", label: "ML / AI", sublabel: "MLflow · SageMaker · Vertex · Azure OpenAI", turgonLead: false, gapPriority: 8 },
];

const TURGON_FIT_LABELS = {
  catalog_governance: "Data Catalogs & Governance",
  lakehouse_wh: "Data Lake / Warehouse Setup & Management",
  data_quality: "Data Quality & Compliance",
  lakehouse_storage: "Lakehouse Storage & Medallion",
};

const CONFIDENCE_LABELS = { C: "Call-confirmed", E: "Enrichment", I: "Implied" };

const SECTION_TAB_MAP = [
  { tab: "research", patterns: [/executive\s+summary/i, /company\s+snapshot/i, /modernization\s+signals/i, /job\s+market/i] },
  { tab: "intel", patterns: [/pain\s+hypothesis/i, /turgon\s+angle/i, /first[- ]party/i, /hubspot/i, /open\s+items/i, /call\s+intel/i] },
  { tab: "techstack", patterns: [/technology\s+stack/i, /tech\s+stack/i, /data\s+(&|and)\s+integration/i] },
  { tab: "businessunits", patterns: [/account\s+coverage/i, /persona\s+ladder/i, /business\s+unit/i, /coverage\s+strategy/i] },
  { tab: "com", patterns: [/business\s+case/i, /command\s+of\s+the\s+message/i] },
  { tab: "footer", patterns: [/sources/i, /links/i] },
];

const VENDOR_TO_LAYER = {
  // Source systems
  "SAP ECC": "source_systems", "SAP S/4HANA": "source_systems", "SAP S/4HANA Cloud": "source_systems",
  "Salesforce": "source_systems", "Oracle EBS": "source_systems", "JD Edwards": "source_systems",
  "QAD": "source_systems", "Workday": "source_systems", "ServiceNow": "source_systems",
  "HubSpot": "source_systems", "NetSuite": "source_systems", "MySQL": "source_systems",
  "PostgreSQL": "source_systems", "MongoDB": "source_systems", "Kafka": "source_systems",
  "Uber Freight TMS": "source_systems",
  // Ingestion
  "Fivetran": "ingestion", "Airbyte": "ingestion", "Matillion": "ingestion",
  "Informatica": "ingestion", "Talend": "ingestion", "dbt": "ingestion", "MuleSoft": "ingestion",
  "SnapLogic": "ingestion", "Boomi": "ingestion", "Stitch": "ingestion",
  // Platform
  "Snowflake": "platform", "Databricks": "platform", "Microsoft Fabric": "platform", "Fabric": "platform",
  "BigQuery": "platform", "Redshift": "platform", "SAP Datasphere": "platform",
  "SAP Business Data Cloud": "platform", "Synapse": "platform", "Teradata": "platform",
  // Lakehouse storage
  "Delta Lake": "lakehouse_storage", "Delta": "lakehouse_storage", "Iceberg": "lakehouse_storage",
  "Apache Iceberg": "lakehouse_storage", "Hudi": "lakehouse_storage", "S3": "lakehouse_storage",
  "ADLS": "lakehouse_storage", "GCS": "lakehouse_storage", "Azure Data Lake": "lakehouse_storage",
  // Semantic
  "dbt Semantic Layer": "semantic_layer", "Cube": "semantic_layer", "AtScale": "semantic_layer",
  "LookML": "semantic_layer", "Looker Semantic Layer": "semantic_layer",
  // Catalog & governance
  "Alation": "catalog_governance", "Collibra": "catalog_governance", "Atlan": "catalog_governance",
  "Microsoft Purview": "catalog_governance", "Purview": "catalog_governance", "Stibo MDM": "catalog_governance",
  "Stibo Systems MDM": "catalog_governance", "Informatica Axon": "catalog_governance",
  // Data quality
  "Monte Carlo": "data_quality", "Great Expectations": "data_quality", "Soda": "data_quality",
  "Anomalo": "data_quality", "Bigeye": "data_quality", "Acceldata": "data_quality",
  // BI
  "Tableau": "bi_viz", "Power BI": "bi_viz", "Looker": "bi_viz", "Qlik": "bi_viz",
  "ThoughtSpot": "bi_viz", "Sigma": "bi_viz",
  // ML/AI
  "MLflow": "ml_ai", "SageMaker": "ml_ai", "Vertex AI": "ml_ai", "Vertex": "ml_ai",
  "Azure OpenAI": "ml_ai", "OpenAI": "ml_ai", "Databricks ML": "ml_ai", "DataRobot": "ml_ai",
};

const COM_FIELDS = [
  { key: "situation", label: "The Situation" },
  { key: "wedge", label: "The Wedge" },
  { key: "before", label: "Before (pain)" },
  { key: "required_capability", label: "Required Capability" },
  { key: "differentiator", label: "Turgon Differentiator" },
  { key: "proof", label: "Proof Points", confirmFlag: true },
  { key: "after", label: "After (value)" },
  { key: "next_step", label: "Suggested Next Step for AE" },
];

const STATUS_PILLS = {
  not_contacted: "pill-gray",
  active: "pill-blue",
  "active — seq c": "pill-blue",
  connected: "pill-blue",
  "meeting held": "pill-green",
  meeting_held: "pill-green",
  dnc: "pill-red",
  "dnc-mobile": "pill-red",
  "sent connect": "pill-gray",
};
