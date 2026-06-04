export const farmerModules = [
  {
    title: 'KYC & onboarding',
    goal: 'Register trusted farmers with low-friction mobile, offline, OTP, SMS, and USSD options.',
    captures: ['Farmer registration', 'National ID verification', 'Farmer profile', 'Phone number', 'Farm location', 'GPS coordinates', 'Cooperative/group', 'Preferred language'],
    features: ['OTP authentication', 'Offline registration queues', 'USSD/SMS fallback', 'Voice-assisted mobile onboarding']
  },
  {
    title: 'Water source management',
    goal: 'Track irrigation safety, contamination risk, and water availability trends for crop health and produce safety.',
    captures: ['Source type', 'Water quality', 'Water usage', 'Water contamination risk', 'Irrigation method', 'Water availability trends'],
    features: ['Risk scoring', 'Water safety reminders', 'Crop-health correlation analytics']
  },
  {
    title: 'Fertilizer use',
    goal: 'Maintain fertilizer provenance and application records while warning farmers about unsafe overuse.',
    captures: ['Fertilizer type', 'Fertilizer quality', 'Application timing', 'Soil nutrient management', 'Supplier information', 'Quantity used', 'Organic/chemical classification', 'Cost'],
    features: ['Fertilizer history', 'Application reminders', 'Overuse warnings', 'Supplier traceability']
  },
  {
    title: 'Planting',
    goal: 'Create a crop cycle baseline that powers reminders, expected harvest windows, and future DPP records.',
    captures: ['Crop type', 'Seed quality', 'Planting date', 'Land size', 'Seed variety/type', 'Expected harvest date', 'Planting method'],
    features: ['Crop cycle tracking', 'Seasonal reminders', 'Weather integration', 'Expected yield estimates']
  },
  {
    title: 'Weeding',
    goal: 'Record manual and chemical weeding activities for traceability and labor planning.',
    captures: ['Manual or chemical method', 'Jembe/manual uprooting', 'Herbicide usage', 'Herbicide quantity', 'Date of weeding', 'Labor used'],
    features: ['Reminder scheduling', 'Activity history', 'Labor/cost tracking']
  },
  {
    title: 'Pest control',
    goal: 'Capture pest, pesticide, disease, and pre-harvest interval data before produce reaches the market.',
    captures: ['Pest identified', 'Control method', 'Chemical used', 'Date applied', 'Pesticide quality/type', 'Safety interval before harvest', 'Disease observations'],
    features: ['AI pest diagnosis', 'Harvest safety warnings', 'Pesticide compliance checks', 'Chemical waiting-period countdown']
  },
  {
    title: 'Harvesting',
    goal: 'Generate traceable harvest lots and grade produce before storage.',
    captures: ['Harvest date', 'Harvest time', 'Quality grade', 'Quantity harvested', 'Hygiene status', 'Pest contamination status', 'Harvest method'],
    features: ['Batch generation', 'Harvest lot tracking', 'Produce grading', 'Hygiene prompts']
  },
  {
    title: 'Post-harvest storage',
    goal: 'Protect freshness and reduce losses immediately before aggregator inspection.',
    captures: ['Storage type', 'Temperature', 'Humidity', 'Ventilation', 'Light exposure', 'Moisture', 'Pest/fungal contamination', 'Bruising', 'Spoilage percentage', 'Ripeness', 'Freshness score', 'Color quality', 'Firmness', 'Odor abnormalities', 'Packaging status', 'Crate type', 'Stack height', 'Handling frequency', 'Storage duration', 'Chemical residue waiting period', 'Hygiene score', 'Cross-contamination risk', 'Water contamination exposure', 'Batch number', 'Farm ID', 'Harvest lot ID', 'Storage timestamp'],
    features: ['Temperature alerts', 'Spoilage risk prediction', 'Shelf-life estimation', 'AI storage recommendations']
  },
  {
    title: 'Handover to aggregator',
    goal: 'Generate the DPP and mark produce ready for aggregator inspection; the farmer workflow ends here.',
    captures: ['Digital Product Passport', 'QR code', 'Ready-for-inspection status', 'Handover timestamp'],
    features: ['Tamper-resistant QR', 'Mobile DPP view', 'Aggregator scanner compatibility']
  }
];

export const aggregatorModules = [
  {
    title: 'DPP scanning & verification',
    goal: 'Authenticate produce before intake and validate farmer, batch, storage, chemical, and harvest timelines.',
    captures: ['DPP QR scan', 'Farmer identity', 'Batch validity', 'Storage history', 'Chemical waiting periods', 'Harvest timeline', 'Temperature compliance', 'Spoilage indicators'],
    decision: 'Valid DPP proceeds to inspection; invalid or risky DPP is flagged for rejection or supervisor review.'
  },
  {
    title: 'Inspection & quality control',
    goal: 'Confirm actual quality and quantity against the DPP before accepting stock.',
    captures: ['Stock-in confirmation', 'Stock quantities', 'Batch number', 'Produce location', 'Moisture content', 'Freshness score', 'Physical damage', 'Contamination level', 'Weight verification', 'Grading confirmation'],
    decision: 'Accepted batches enter stock, invoice, transport, and payment workflows. Rejected batches are returned at farmer cost.'
  },
  {
    title: 'Aggregator storage & stock',
    goal: 'Maintain traceable warehouse inventory, shelf-life status, and cold-chain history.',
    captures: ['Stock in', 'Batch quantities', 'Warehouse location', 'Storage temperature', 'Cold-chain metrics', 'Shelf-life tracking', 'Product movement history'],
    decision: 'Stock movements preserve batch lineage for retailers, exporters, processors, and supermarkets.'
  },
  {
    title: 'Transportation',
    goal: 'Move accepted produce with route, vehicle, driver, checkpoint, and temperature visibility.',
    captures: ['Route map', 'Vehicle details', 'Distance', 'Delivery time', 'Transport temperature', 'Cold-chain continuity', 'Driver details', 'Delivery checkpoints'],
    decision: 'Cold-chain breaks trigger alerts, incident logs, and shelf-life recalculation.'
  },
  {
    title: 'Billing & invoice generation',
    goal: 'Calculate payable value from accepted quantity, grade, rates, fees, taxes, and deductions.',
    captures: ['Invoice', 'Quantity accepted', 'Accepted grade', 'Price/rate', 'Tax', 'Aggregator fees', 'Deductions'],
    decision: 'Only accepted stock creates payable invoices.'
  },
  {
    title: 'Payment to farmer',
    goal: 'Initiate and reconcile mobile money or wallet payments with farmer notifications.',
    captures: ['Payment method', 'Amount paid', 'Payment date', 'Transaction ID', 'Wallet/mobile money reference'],
    decision: 'Payment confirmation SMS and transaction history close the farmer settlement loop.'
  },
  {
    title: 'Market distribution',
    goal: 'Deliver traceable produce to retailers, exporters, supermarkets, and processors.',
    captures: ['Buyer type', 'Delivery verification', 'Distribution batch', 'Destination', 'Dispatch quantity', 'Receiving confirmation'],
    decision: 'Batch traceability and stock movement visibility continue beyond aggregator dispatch.'
  }
];

export const databaseModules = {
  farmer: ['User', 'FarmerProfile', 'Farm', 'WaterSource', 'FertilizerUsage', 'PlantingRecord', 'WeedingRecord', 'PestControlRecord', 'HarvestRecord', 'StorageMetrics', 'ProduceBatch', 'DPPRecord'],
  aggregator: ['AggregatorProfile', 'InspectionRecord', 'StockInventory', 'WarehouseStorage', 'TransportLog', 'Invoice', 'Billing', 'Payment', 'RejectionRecord', 'DistributionRecord']
};

export const metrics = ['Farmer onboarding count', 'Produce batches verified', 'Produce acceptance rate', 'Rejection rate', 'Post-harvest loss reduction', 'Average storage quality score', 'Average payment completion time', 'Spoilage reduction', 'Transport efficiency', 'Traceability completeness score'];

export const roadmap = [
  { phase: 'MVP 0-3 months', items: ['Farmer onboarding', 'Farm and crop records', 'Harvest and storage capture', 'DPP QR generation', 'Aggregator scanning', 'Inspection accept/reject', 'Basic stock intake', 'SMS alerts'] },
  { phase: 'Pilot 3-6 months', items: ['Offline-first sync', 'USSD registration', 'Mobile money payment initiation', 'Warehouse temperature tracking', 'Rejection return logistics', 'Dashboards for cooperatives'] },
  { phase: 'Scale 6-12 months', items: ['AI pest diagnosis', 'Spoilage prediction', 'Cold-chain telemetry', 'Buyer distribution portal', 'Advanced fraud detection', 'API integrations with regulators/exporters'] },
  { phase: 'Pan-African 12+ months', items: ['Multi-country compliance packs', 'Multi-currency settlement', 'Regional language expansion', 'Interoperable DPP standards', 'Marketplace integrations'] }
];
