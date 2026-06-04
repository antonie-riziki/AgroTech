# AgroTrace Farmer + Aggregator Ecosystem Blueprint

## 1. Product Requirements Document (PRD)

### Vision
AgroTrace is a Kenya-first and Africa-scalable produce traceability ecosystem composed of two connected platforms: a farmer platform and an aggregator platform. It supports smallholder farmers from onboarding through cultivation, harvest, post-harvest storage, and DPP handover, then allows aggregators to verify, inspect, accept or reject, store, transport, invoice, pay, and distribute produce.

### Product principles
- **Simplicity for farmers:** icon-led mobile UX, local languages, voice prompts, SMS, USSD, and offline-first capture.
- **Traceability:** every farm, input, harvest, storage, inspection, logistics, payment, and distribution event is connected to a batch.
- **Post-harvest quality preservation:** storage temperature, humidity, handling, safety, spoilage, and freshness data drive alerts and recommendations.
- **Clear platform boundary:** the farmer workflow ends after DPP QR generation and ready-for-inspection status. The aggregator workflow starts with DPP scanning and produce verification.
- **Strict rejection rule:** rejected produce is returned to the farmer at farmer cost; the rejection reason is documented; no farmer payment is initiated; aggregator stock is not updated.

### Personas
| Persona | Needs | Success outcome |
| --- | --- | --- |
| Smallholder farmer | Simple activity capture, reminders, better acceptance, fast payment | Batch accepted and paid with minimal digital burden |
| Cooperative agent | Help farmers register and verify activities | More complete farmer records and fewer rejected batches |
| Aggregator inspector | Scan DPP, inspect produce, accept/reject confidently | Faster intake with defensible quality decisions |
| Warehouse manager | See stock, location, shelf life, and cold-chain status | Lower spoilage and better dispatch planning |
| Accountant | Generate invoices and reconcile mobile money payments | Accurate farmer settlement history |
| Logistics dispatcher | Assign routes, vehicles, drivers, and checkpoints | On-time deliveries with cold-chain continuity |
| Buyer | Receive traceable produce with verified batch history | Trustworthy source and quality documentation |

## 2. System Architecture

```mermaid
flowchart LR
  Farmer[Farmer Mobile/PWA\nOffline + SMS + USSD] --> API[API Gateway\nAuth, rate limits, tenant routing]
  Aggregator[Aggregator Web/Mobile\nScanner + inspection + warehouse] --> API
  API --> Trace[Traceability Core\nDPP, batch ledger, inspection, stock]
  API --> Notify[Notifications\nSMS, WhatsApp, push]
  Trace --> DB[(PostgreSQL + PostGIS)]
  Trace --> Events[(Event Ledger)]
  Trace --> AI[AI Services\nPest, spoilage, grading]
  Trace --> Pay[Mobile Money + Wallets]
  Trace --> IoT[IoT / Cold Chain Telemetry]
  Trace --> Buyers[Buyer / Exporter APIs]
```

### Components
- Farmer app: offline-first mobile/PWA, local language packs, icon-based tasks, GPS capture, photo evidence, and sync queue.
- Aggregator app: QR scanner, inspection console, rejection notes, stock intake, warehouse temperature, route tracking, billing, payment, and distribution.
- API gateway: authentication, authorization, request validation, tenant routing, throttling, webhooks, and audit logging.
- Traceability core: event-sourced batch ledger, DPP signing, inspection state machine, quality scoring, warehouse inventory, logistics, invoice, and payment services.
- Data layer: PostgreSQL, PostGIS, object storage for images, time-series telemetry, analytics warehouse, and immutable event hashes.

## 3. Database Schema

### Farmer-side modules
| Table | Purpose | Key relationships |
| --- | --- | --- |
| User | Auth identity, phone, role, OTP status, device sessions | Has one FarmerProfile or AggregatorProfile |
| FarmerProfile | National ID, cooperative, language, payment details | Belongs to User |
| Farm | Farm location, GPS, size, ownership metadata | Belongs to FarmerProfile |
| WaterSource | Water type, quality, usage, contamination risk | Belongs to Farm |
| FertilizerUsage | Fertilizer type, supplier, quantity, cost, timing | Belongs to Farm and ProduceBatch/crop cycle |
| PlantingRecord | Crop, seed, variety, date, expected harvest | Belongs to Farm |
| WeedingRecord | Manual/chemical method, herbicide, labor | Belongs to PlantingRecord |
| PestControlRecord | Pest, chemical, safety interval, disease observations | Belongs to PlantingRecord |
| HarvestRecord | Harvest date/time, grade, quantity, hygiene | Belongs to PlantingRecord |
| StorageMetrics | Environmental, quality, handling, safety, traceability metrics | Belongs to ProduceBatch |
| ProduceBatch | Batch number, status, grade, quantity, lifecycle state | Links farm records to DPP and aggregator records |
| DPPRecord | Signed DPP payload, QR URL, hash, issuance, revocation | Belongs to ProduceBatch |

### Aggregator-side modules
| Table | Purpose | Key relationships |
| --- | --- | --- |
| AggregatorProfile | Aggregator identity, depots, compliance, settlement settings | Belongs to User |
| InspectionRecord | DPP scan, measured quality, quantity, grade, accept/reject | Belongs to ProduceBatch |
| StockInventory | Accepted quantity, stock status, warehouse, movement | Created only after acceptance |
| WarehouseStorage | Warehouse temperature, cold-chain, shelf life, location | Belongs to StockInventory |
| TransportLog | Vehicle, driver, route, checkpoints, temperature | Belongs to stock movement/distribution |
| Invoice | Accepted quantity, grade, rate, tax, fees, deductions | Created only after acceptance |
| Billing | Aggregator charges, accounting state, reconciliation | Belongs to Invoice |
| Payment | Farmer payment method, amount, transaction ID, status | Belongs to Invoice |
| RejectionRecord | Rejection reason, return note, farmer-cost logistics | Created only after rejection |
| DistributionRecord | Buyer, destination, dispatch, delivery verification | Belongs to StockInventory |

## 4. Farmer Workflow Diagram

```mermaid
flowchart TD
  A[KYC / onboarding] --> B[Water source management]
  B --> C[Fertilizer use]
  C --> D[Planting]
  D --> E[Weeding]
  E --> F[Pest control]
  F --> G[Harvesting]
  G --> H[Post-harvest storage metrics]
  H --> I[Generate DPP QR]
  I --> J[Ready for aggregator inspection]
  J --> K[Farmer workflow ends]
```

## 5. Aggregator Workflow Diagram

```mermaid
flowchart TD
  A[Scan DPP QR] --> B[Verify farmer, batch, storage, chemical, harvest, temperature]
  B --> C[Inspect produce quality and quantity]
  C --> D{Accepted?}
  D -->|Yes| E[Stock intake]
  E --> F[Warehouse storage]
  F --> G[Transportation]
  G --> H[Invoice and billing]
  H --> I[Payment to farmer]
  I --> J[Market distribution]
  D -->|No| R[Record rejection reason]
  R --> S[Notify farmer]
  S --> T[Generate return note]
  T --> U[Assign farmer-cost return logistics]
  U --> V[No stock update and no payment]
```

## 6. API Architecture

| Domain | Endpoints |
| --- | --- |
| Auth | `POST /auth/otp/request`, `POST /auth/otp/verify`, `POST /auth/device-bind` |
| Farmer | `POST /farmers`, `GET /farmers/:id`, `PATCH /farmers/:id` |
| Farm records | `/farms`, `/water-sources`, `/fertilizer-usages`, `/planting-records`, `/weeding-records`, `/pest-control-records` |
| Harvest/storage | `/harvest-records`, `/storage-metrics`, `/produce-batches` |
| DPP | `POST /dpp/generate`, `GET /dpp/:id`, `POST /dpp/verify`, `POST /dpp/revoke` |
| Aggregator | `/aggregators`, `/inspections`, `/rejections`, `/stock-inventory`, `/warehouse-storage` |
| Logistics | `/transport-logs`, `/routes`, `/delivery-checkpoints` |
| Finance | `/invoices`, `/billing`, `/payments`, `/payment-webhooks/mobile-money` |
| Distribution | `/distribution-records`, `/buyers`, `/delivery-verifications` |
| Offline sync | `POST /sync/push`, `GET /sync/pull?since=cursor` |

## 7. Mobile UI/UX Flows

### Farmer UX
1. Choose language and verify phone via OTP.
2. Register farmer using assisted cards: identity, farm GPS, cooperative, and payment phone.
3. Show today’s farming tasks using icons and voice prompts.
4. Capture crop activities with short forms, defaults, photos, and offline save.
5. Show harvest readiness and chemical waiting-period warnings.
6. Capture post-harvest storage metrics with color-coded risk indicators.
7. Generate DPP QR and show “Ready for Aggregator Inspection.”

### Aggregator UX
1. Open scanner and scan DPP QR.
2. View verification summary: pass, review, or fail.
3. Complete inspection checklist with weight, moisture, freshness, damage, contamination, and grade.
4. Accept or reject batch.
5. Accepted: create stock, invoice, and payment initiation.
6. Rejected: record reason, notify farmer, generate return note, and assign return logistics at farmer cost.
7. Manage warehouse, transport, delivery, and buyer distribution dashboard.

## 8. QR/DPP Verification Logic

```text
1. Decode QR and retrieve DPP payload.
2. Verify payload signature, issuer key, expiry, revocation status, and event hash chain.
3. Validate farmer identity, farm GPS, crop, planting, fertilizer, pest control, harvest, storage, and batch status.
4. Check chemical waiting period, harvest age, storage temperature compliance, spoilage indicators, and duplicate acceptance.
5. Return PASS, REVIEW, or FAIL.
6. PASS allows inspection. REVIEW requires supervisor notes. FAIL blocks acceptance.
```

## 9. Storage Quality Monitoring Logic

Quality score inputs:
- Environmental: storage type, temperature, humidity, ventilation, light exposure, moisture.
- Quality: pest contamination, fungal contamination, bruising, spoilage percentage, ripeness, freshness, color, firmness, odor.
- Handling: packaging, crate type, stack height, handling frequency, duration.
- Safety: chemical residue waiting period, hygiene, cross-contamination, water contamination exposure.
- Traceability: batch number, farm ID, harvest lot ID, storage timestamp.

Risk outputs:
- Temperature alert.
- Spoilage risk prediction.
- Shelf-life estimate.
- Storage recommendation.
- Inspection warning flags.

## 10. Rejection Workflow Logic

```mermaid
flowchart TD
  A[Inspector rejects batch] --> B[Select reason and capture evidence]
  B --> C[Create RejectionRecord]
  C --> D[Mark batch REJECTED]
  D --> E[Notify farmer immediately]
  E --> F[Generate return note]
  F --> G[Assign return logistics]
  G --> H[Farmer incurs return transport cost]
  D --> I[Do not create stock]
  D --> J[Do not create invoice or payment]
```

## 11. Logistics Workflow

- Accepted stock receives warehouse location and shelf-life clock.
- Dispatch planner selects buyer, route, vehicle, driver, and required cold-chain conditions.
- Driver app captures checkpoint arrival, temperature, GPS, and delivery proof.
- Cold-chain breaks trigger incident logs, alerts, and shelf-life recalculation.
- Buyer confirms received quantity and quality; distribution record keeps the batch traceable.

## 12. MVP Roadmap

| Phase | Scope |
| --- | --- |
| MVP 0-3 months | Onboarding, farm/crop records, harvest/storage capture, DPP QR, scan, inspect, accept/reject, stock intake, SMS alerts |
| Pilot 3-6 months | Offline sync, USSD, mobile money initiation, warehouse temperature, rejection logistics, cooperative dashboards |
| Scale 6-12 months | AI pest diagnosis, spoilage prediction, cold-chain telemetry, buyer portal, fraud detection, regulator/exporter APIs |
| Pan-African 12+ months | Multi-country compliance, multi-currency settlement, language expansion, interoperable DPP, marketplaces |

## 13. Scalability Strategy

- Use tenant-aware architecture for aggregators, cooperatives, counties, and countries.
- Partition high-volume event data by tenant, crop, geography, and time.
- Use PostGIS for farms, depots, routes, and regional quality analytics.
- Use queues for offline sync, SMS, payment webhooks, DPP signing, and notification fanout.
- Keep DPP verification interoperable through signed JSON payloads and future GS1/EPCIS alignment.
- Add country compliance packs for national ID, tax, mobile money, pesticide rules, export documents, and languages.

## 14. Offline-First Strategy

- Local writes use temporary UUIDs and append-only sync events.
- Forms save without internet and show pending-sync status.
- DPP summaries are cached locally for scanner use in poor connectivity.
- Server resolves conflicts using event versions, timestamps, user role priority, and supervisor review.
- SMS/USSD supports onboarding, reminders, DPP readiness, rejection alerts, and payment confirmations.

## 15. Security and Fraud Prevention Architecture

- OTP auth, device binding, session risk scoring, and role-based access control.
- Signed DPP payloads, immutable event hashes, QR replay detection, and revocation checks.
- Encrypted PII, tokenized national ID references, audit logs, and least-privilege service tokens.
- GPS/photo metadata validation, impossible timeline detection, duplicate batch detection, and suspicious grade-change alerts.
- Verified mobile money webhooks and payment reconciliation controls.
- Inspector approvals and supervisor overrides for high-value or risky batches.
