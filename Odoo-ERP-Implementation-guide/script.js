// Odoo ERP Implementation Guide
// Created by Deema - Odoo Implementation Specialist - Deeakk.consult@gmail.com

const stepsData = [
    {
        number: 1,
        title: "Install Odoo & activate modules",
        subtitle: "Hosting · Localization · Core & wave modules",
        content: `
            <ul>
                <li><i class="fas fa-check-circle"></i> <strong>Country localization first:</strong>provides taxes, chart of accounts, payroll rules.</li>
                <li><i class="fas fa-cube"></i> <strong>Core modules:</strong>Inventory, Manufacturing, Purchase, Sales, Accounting, POS, Payroll, HR.</li>
                <li><i class="fas fa-chart-line"></i> <strong>Second wave:</strong>Website, Maintenance, Fleet, Email/SMS Marketing.</li>
                <li><i class="fas fa-cloud-upload-alt"></i> <strong>Hosting options:</strong>Odoo.sh (cloud), On‑premise, Private cloud (AWS/Azure).</li>
                <li><i class="fas fa-building"></i> <strong>Edition:</strong>Enterprise recommended for any business with 5+ users or payroll needs.</li>
            </ul>
            <div class="warning-note"><i class="fas fa-exclamation-triangle"></i>Install localization BEFORE configuring Accounting or Payroll; installing after creates duplicate records and conflicts.</div>
            <div class="code-note"><i class="fas fa-terminal"></i> After install:Apps menu → search modules → Activate. Verify localization taxes.</div>
        `
    },
    {
        number: 2,
        title: "Company & general settings",
        subtitle: "Currencies · Users · Multi‑currency",
        content: `
            <ul>
                <li><i class="fas fa-building"></i> <strong>Company info:</strong>Legal name, country, logo, VAT, fiscal year.</li>
                <li><i class="fas fa-dollar-sign"></i> Set primary currency before any transaction. Activate multi-currency in Accounting → Currencies.</li>
                <li><i class="fas fa-chart-line"></i> Exchange rates: set to automatic (daily) correct rates before first PO/invoice.</li>
                <li><i class="fas fa-toggle-on"></i> <strong>Key settings to enable:</strong> multi-currency, storage locations, multi-step routes, landed costs, purchase agreements, pricelists, commissions, lot tracking.</li>
                <li><i class="fas fa-users"></i> User accounts: create & assign access rights per role BEFORE training.</li>
            </ul>
            <div class="code-note"><i class="fas fa-flag-checkered"></i> Settings → General Settings → enable [Manage multiple companies/currencies] if needed.</div>
        `
    },
    {
        number: 3,
        title: "Chart of accounts & accounting",
        subtitle: "Taxes · Fiscal positions · Journals",
        content: `
            <ul>
                <li><i class="fas fa-book"></i> Pre-built chart of accounts by localization; review and adapt.</li>
                <li><i class="fas fa-list-ul"></i> <strong>Key accounts</strong>: Receivables, payables, VAT payable, COGS, revenue, salaries.</li>
                <li><i class="fas fa-coins"></i> Journals: customer invoices, vendor bills, bank, cash, payroll (one per currency).</li>
                <li><i class="fas fa-percent"></i> Taxes: standard rate, zero-rated exports, exempt products; verify % from localization.</li>
                <li><i class="fas fa-exchange-alt"></i> Fiscal positions: domestic B2C/B2B, export (zero-rated), import (no local VAT).</li>
            </ul>
            <div class="warning-note"><i class="fas fa-undo-alt"></i> Get this right before any invoices are posted; changing account codes after transactions requires corrective entries.</div>
        `
    },
    {
        number: 4,
        title: "Warehouses & inventory locations",
        subtitle: "FIFO · Replenishment rules · Sub‑locations",
        content: `
            <ul>
                <li><i class="fas fa-warehouse"></i> Create warehouses: name, short code, incoming/outgoing steps (1-3).</li>
                <li><i class="fas fa-map-marker-alt"></i> Auto-created locations: Stock, Input, Output, QC, Packing per warehouse.</li>
                <li><i class="fas fa-chart-simple"></i> <strong>Removal strategy:</strong>Set FIFO on each warehouse Stock location + on product categories.</li>
                <li><i class="fas fa-layer-group"></i> Sub-locations: zones, aisles, shelves, bins store as internal child locations.</li>
                <li><i class="fas fa-cart-arrow-down"></i> Replenishment rules: min qty / max qty per product — triggers auto-transfer when stock drops below min.</li>
            </ul>
            <div class="code-note"><i class="fas fa-database"></i> Set up all locations BEFORE creating products or entering stock. Changing after stock exists is complex.</div>
        `
    },
    {
        number: 5,
        title: "Products & product categories",
        subtitle: "Attributes · Variants · Costing method",
        content: `
            <ul>
                <li><i class="fas fa-tags"></i> <strong>Categories first:</strong>set costing method [FIFO/AVCO] per category.</li>
                <li><i class="fas fa-font"></i> Naming convention: [Type] --> [Model] then Attributes; never embed variants in the name.</li>
                <li><i class="fas fa-boxes"></i> Product type: Storable [tracked], Consumable, Service.</li>
                <li><i class="fas fa-palette"></i> Attributes & variants: Size, Color, Material; auto‑generates one variant per combination.</li>
                <li><i class="fas fa-route"></i> Routes on product: Inventory tab —-> set replenishment route and removal strategy.</li>
            </ul>
            <div class="grid-2col">
                <div><i class="fas fa-barcode"></i> SKU, barcode, sales price, cost</div>
                <div><i class="fas fa-weight-hanging"></i> Unit of measure &amp; packaging</div>
            </div>
        `
    },
    {
        number: 6,
        title: "Suppliers & purchase agreements",
        subtitle: "Vendor pricelists · Blanket orders · Landed costs",
        content: `
            <ul>
                <li><i class="fas fa-truck"></i> Vendor records: country, currency, payment terms, lead time, fiscal position.</li>
                <li><i class="fas fa-file-invoice-dollar"></i> Vendor pricelists: per-product pricing, MOQ, lead time (Purchase tab).</li>
                <li><i class="fas fa-file-signature"></i> Blanket orders: Purchase Agreements → Blanket Order; locks price and total qty for contract period.</li>
                <li><i class="fas fa-ship"></i> Landed costs: after receipt validated → add customs, freight, port fees; split across received stock.</li>
            </ul>
            <div class="code-note"><i class="fas fa-chart-line"></i> PO from blanket: Click [New Quotation] from agreement; draws down agreed qty automatically.</div>
        `
    },
    {
        number: 7,
        title: "Manufacturing: BOMs & work centers",
        subtitle: "Routing · Subcontracting · Work orders",
        content: `
            <ul>
                <li><i class="fas fa-industry"></i> Work centers: capacity, efficiency %, cost/hour, working hours.</li>
                <li><i class="fas fa-clipboard-list"></i> Bills of materials (BOM): finished product + components + manufacturing location.</li>
                <li><i class="fas fa-diagram-project"></i> Routing: Operations tab in BOM → define sequence of steps assigned to work center.</li>
                <li><i class="fas fa-cogs"></i> Manufacturing order: confirm MO → auto-reserves raw materials + creates work orders.</li>
                <li><i class="fas fa-handshake"></i> Subcontracting: enable if some manufacturing is outsourced to third-party factories.</li>
            </ul>
            <div class="warning-note"><i class="fas fa-clock"></i> Define work centers BEFORE BOMs to avoid missing routing assignments.</div>
        `
    },
    {
        number: 8,
        title: "Sales, POS & CRM",
        subtitle: "Pricelists · Commissions · Pipeline",
        content: `
            <ul>
                <li><i class="fas fa-chart-pie"></i> Sales teams: per channel B2B, Retail, eCommerce; assign members and targets.</li>
                <li><i class="fas fa-tag"></i> Pricelists: Base + wholesale + foreign currency + promotional; assign per customer.</li>
                <li><i class="fas fa-percent"></i> Commission plans: % per product category, triggered on invoice paid.</li>
                <li><i class="fas fa-cash-register"></i> POS per store: link to store inventory location, payment methods, loyalty.</li>
                <li><i class="fas fa-chart-line"></i> CRM pipeline: Leads → qualified → proposal → won/lost; converts to sales order on win.</li>
            </ul>
            <div class="code-note"><i class="fas fa-chart-simple"></i> Reporting: Sales Analysis by day/team/salesperson — schedule daily email.</div>
        `
    },
    {
        number: 9,
        title: "HR, payroll & employees",
        subtitle: "Contracts · Salary structures · Loan deductions",
        content: `
            <ul>
                <li><i class="fas fa-sitemap"></i> Departments & positions: create org structure before importing employees.</li>
                <li><i class="fas fa-id-card"></i> Employee records: legal name, department, manager, bank account.</li>
                <li><i class="fas fa-file-contract"></i> Contracts: contract type, start date, wage, pay schedule.</li>
                <li><i class="fas fa-calculator"></i> Salary structure: pre-built by localization.</li>
                <li><i class="fas fa-hand-holding-usd"></i> Loan deductions: fixed monthly deduction stops automatically when repaid.</li>
            </ul>
            <div class="warning-note"><i class="fas fa-exclamation-circle"></i> Contracts & payroll cannot be bulk imported — create manually per employee.</div>
        `
    },
    {
        number: 10,
        title: "Import master data & go-live",
        subtitle: "CSV templates · Opening stock · Parallel run",
        content: `
            <ul>
                <li><i class="fas fa-upload"></i> Import order: Categories → Products → Variants → Vendors → Customers → Employees → Opening stock.</li>
                <li><i class="fas fa-file-csv"></i> Download template → fill CSV → Test → fix errors → Import. Use UTF-8, date format YYYY-MM-DD.</li>
                <li><i class="fas fa-box-open"></i> Opening stock: Inventory → Physical Inventory → import on go-live morning.</li>
                <li><i class="fas fa-coins"></i> Opening balances: manual journal entry on go-live date.</li>
                <li><i class="fas fa-rocket"></i> Run 2 weeks parallel + hypercare support for first 2 weeks post go-live.</li>
            </ul>
            <div class="code-note"><i class="fas fa-database"></i> Master data import sequence is critical: categories first, products second.</div>
        `
    }
];

const stepsNav = document.getElementById('stepsNav');
const stepsContainer = document.getElementById('stepsContainer');

function renderSteps() {
    stepsNav.innerHTML = '';
    stepsContainer.innerHTML = '';

    stepsData.forEach((step) => {
        const iconMap = {1:'server',2:'sliders-h',3:'book',4:'warehouse',5:'box',6:'truck',7:'microchip',8:'chart-line',9:'users',10:'flag-checkered'};
        
        const navBtn = document.createElement('button');
        navBtn.className = 'nav-step';
        navBtn.innerHTML = `<i class="fas fa-${iconMap[step.number]}"></i> ${step.number}. ${step.title.split(' ')[0]}`;
        navBtn.addEventListener('click', () => {
            document.getElementById(`step-${step.number}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
            updateActiveNav(step.number);
        });
        stepsNav.appendChild(navBtn);

        const stepCard = document.createElement('div');
        stepCard.className = 'step-card';
        stepCard.id = `step-${step.number}`;
        stepCard.innerHTML = `
            <div class="step-header">
                <div class="step-number">${step.number}</div>
                <div class="step-title">${step.title}</div>
                <div class="step-sub"><i class="fas fa-info-circle"></i> ${step.subtitle}</div>
            </div>
            <div class="step-body">${step.content}</div>
        `;
        stepsContainer.appendChild(stepCard);
    });
}

function updateActiveNav(activeStepNum) {
    document.querySelectorAll('.nav-step').forEach((btn, i) => {
        if (i + 1 === activeStepNum) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

function observeSteps() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const stepNum = parseInt(entry.target.id.split('-')[1]);
                if(!isNaN(stepNum)) updateActiveNav(stepNum);
            }
        });
    }, { threshold: 0.5, rootMargin: "-70px 0px -20% 0px" });
    document.querySelectorAll('.step-card').forEach(el => observer.observe(el));
}

renderSteps();
observeSteps();
updateActiveNav(1);

console.log("Odoo ERP Implementation Guide | Created by Deema - Deeakk.consult@gmail.com");