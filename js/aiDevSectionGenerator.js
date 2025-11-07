/**
 * AI Development Section Generator
 * Generates dynamic UI for AI Development Investment section based on config
 */

class AIDevelopmentSectionGenerator {
  static generate() {
    const section = ConfigLoader.getSection('ai-development');
    if (!section) {
      console.error('AI Development section not found in config');
      return '';
    }

    const sectionHTML = this.createSectionContainer(section);
    const parametersHTML = this.createParameters(section);
    const summaryCardsHTML = this.createSummaryCards();

    return sectionHTML + parametersHTML + summaryCardsHTML;
  }

  static createSectionContainer(section) {
    return `
      <section id="${section.id}" class="${section.cssClass} py-12 px-4">
        <div class="max-w-5xl mx-auto">
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-gray-200 p-6 cursor-pointer hover:from-purple-100 hover:to-blue-100 transition-colors" 
                 onclick="toggleSection('${section.id}', this)" 
                 data-toggle-section="${section.id}">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <span class="text-3xl">${section.icon}</span>
                  <div>
                    <h2 class="text-2xl font-bold text-gray-800">${section.title}</h2>
                    <p class="text-gray-600 text-sm mt-1">${section.description}</p>
                  </div>
                </div>
                <svg class="w-6 h-6 text-gray-400 transition-transform duration-300" 
                     id="${section.id}-chevron"
                     fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
              </div>
            </div>

            <form id="${section.id}-form" class="p-8 bg-white">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    `;
  }

  static createParameters(section) {
    return section.parameters
      .map(param => this.createParameterField(param))
      .join('');
  }

  static createParameterField(param) {
    const format = param.display?.format || 'number';
    const badge = param.display?.badge || 'blue-badge';
    
    return `
      <div class="parameter-group" data-param-id="${param.id}">
        <div class="input-label-row mb-2">
          <label for="${param.id}" class="block text-sm font-semibold text-gray-700">
            ${param.label}
          </label>
          <div class="flex items-center gap-2">
            <span class="value-badge ${badge}" id="${param.id}-value">
              ${this.formatValue(param.default, format, param.unit)}
            </span>
            ${param.description ? `
              <div class="tooltip-icon group relative">
                ⓘ
                <div class="invisible group-hover:visible absolute bottom-full left-0 mb-2 w-48 bg-gray-800 text-white text-xs rounded p-2 z-10">
                  ${param.description}
                  <div class="tooltip-arrow"></div>
                </div>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="slider-container mb-2">
          <div class="slider-track"></div>
          <div class="slider-fill" id="${param.id}-fill" style="background: linear-gradient(to right, #8b5cf6, #a78bfa);"></div>
          <input 
            type="range" 
            id="${param.id}"
            name="${param.id}"
            value="${param.default}"
            min="${param.min}"
            max="${param.max}"
            step="${param.step}"
            class="slider-modern"
            aria-label="${param.label}"
            oninput="updateParameterDisplay('${param.id}', '${format}', '${param.unit}'); updateAppState('${param.id}', this.value)"
          />
        </div>

        <div class="range-labels text-xs text-gray-500 flex justify-between">
          <span>${this.formatValue(param.min, format, param.unit)}</span>
          <span>${this.formatValue(param.max, format, param.unit)}</span>
        </div>

        ${param.display?.tooltip ? `
          <div class="helper-text text-xs text-gray-600 mt-2">
            ${param.display.tooltip}
          </div>
        ` : ''}
      </div>
    `;
  }

  static createSummaryCards() {
    return `
            </div>
          </form>

          <!-- Summary Cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 px-8 py-6 border-t border-gray-200 bg-white">
            <!-- Total Development Investment -->
            <div class="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
              <div class="text-sm text-gray-600 mb-1">Total Development Investment</div>
              <div class="text-2xl font-bold text-purple-700" id="total-dev-investment">$480,000</div>
              <div class="text-xs text-gray-500 mt-1">Includes team costs, data, infrastructure</div>
            </div>

            <!-- Time to Market -->
            <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
              <div class="text-sm text-gray-600 mb-1">Time to Market</div>
              <div class="text-2xl font-bold text-blue-700" id="time-to-market">6 months</div>
              <div class="text-xs text-gray-500 mt-1">Until production ready</div>
            </div>

            <!-- Operating Cost per Fax -->
            <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4 border border-blue-200">
              <div class="text-sm text-gray-600 mb-1">Operating Cost per Fax</div>
              <div class="text-2xl font-bold text-blue-700" id="summary-cost-per-fax">$0.80</div>
              <div class="text-xs text-gray-500 mt-1">
                <a href="#" onclick="toggleCostBreakdown(event)" class="text-blue-600 hover:underline">View breakdown →</a>
              </div>

              <!-- Cost Breakdown Details (Collapsible) -->
              <div id="cost-breakdown-summary" class="hidden mt-4 pt-4 border-t border-blue-300 space-y-2">
                <div class="font-semibold text-gray-800 text-sm mb-3">Cost Breakdown:</div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">OCR Processing</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-ocr">$0.30</span>
                </div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">NLP Analysis</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-nlp">$0.25</span>
                </div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">FHIR API Calls</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-fhir">$0.05</span>
                </div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">Data Storage</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-storage">$0.05</span>
                </div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">Infrastructure</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-infra">$0.10</span>
                </div>
                
                <div class="flex justify-between text-xs">
                  <span class="text-gray-700">Monitoring</span>
                  <span class="font-medium text-gray-900" id="cost-breakdown-monitor">$0.05</span>
                </div>
                
                <div class="flex justify-between text-xs border-t border-blue-200 pt-2 mt-2 font-semibold">
                  <span class="text-gray-800">Total</span>
                  <span class="text-blue-700" id="cost-breakdown-total">$0.80</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    `;
  }

  static formatValue(value, format, unit = '') {
    if (value === null || value === undefined) return '0';

    switch (format) {
      case 'currency':
        return '$' + Number(value).toLocaleString(undefined, { 
          minimumFractionDigits: 0, 
          maximumFractionDigits: 0 
        });
      case 'percentage':
        return Number(value).toFixed(1) + '%';
      case 'decimal':
        return Number(value).toFixed(2);
      case 'number':
      default:
        return Number(value).toLocaleString();
    }
  }

  static initializeEventListeners() {
    // Update summary on load
    this.updateSummaryCards();

    // Toggle collapsible section
    const toggler = document.querySelector('[data-toggle-section="ai-development"]');
    if (toggler) {
      toggler.addEventListener('click', function() {
        const chevron = document.getElementById('ai-development-chevron');
        const form = document.getElementById('ai-development-form');
        
        if (form.style.display === 'none') {
          form.style.display = 'grid';
          chevron.style.transform = 'rotate(0deg)';
        } else {
          form.style.display = 'none';
          chevron.style.transform = 'rotate(180deg)';
        }
      });
    }
  }

  static updateSummaryCards() {
    const inputs = appState.inputs;

    // Total Development Investment = (team_size × monthly_cost × development_months) + training_data + infrastructure + tools
    const totalDev = (inputs.team_size * inputs.monthly_cost_per_resource * inputs.development_months) +
                    inputs.training_data_cost + inputs.infrastructure_training_cost + inputs.tools_licenses_cost;
    
    const totalDevEl = document.getElementById('total-dev-investment');
    if (totalDevEl) {
      totalDevEl.textContent = '$' + totalDev.toLocaleString();
    }

    // Time to Market
    const timeToMarketEl = document.getElementById('time-to-market');
    if (timeToMarketEl) {
      timeToMarketEl.textContent = inputs.development_months + ' months';
    }

    // Operating cost per fax
    const costPerFaxEl = document.getElementById('summary-cost-per-fax');
    if (costPerFaxEl) {
      costPerFaxEl.textContent = '$' + inputs.cost_per_fax_op.toFixed(2);
    }

    // Update cost breakdown display
    this.updateCostBreakdownDisplay();
  }

  static updateCostBreakdownDisplay() {
    // Get cost values from inputs
    const ocrCost = parseFloat(document.getElementById('cost_ocr_processing')?.value || 0.30);
    const nlpCost = parseFloat(document.getElementById('cost_nlp_analysis')?.value || 0.25);
    const fhirCost = parseFloat(document.getElementById('cost_fhir_api')?.value || 0.05);
    const storageCost = parseFloat(document.getElementById('cost_data_storage')?.value || 0.05);
    const infraCost = parseFloat(document.getElementById('cost_infrastructure')?.value || 0.10);
    const monitorCost = parseFloat(document.getElementById('cost_monitoring')?.value || 0.05);

    // Update display elements
    const elements = {
      'cost-breakdown-ocr': ocrCost,
      'cost-breakdown-nlp': nlpCost,
      'cost-breakdown-fhir': fhirCost,
      'cost-breakdown-storage': storageCost,
      'cost-breakdown-infra': infraCost,
      'cost-breakdown-monitor': monitorCost
    };

    Object.entries(elements).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = '$' + value.toFixed(2);
    });

    // Update total
    const total = ocrCost + nlpCost + fhirCost + storageCost + infraCost + monitorCost;
    const totalEl = document.getElementById('cost-breakdown-total');
    if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
  }
}

// Global utility functions
function updateParameterDisplay(parameterId, format, unit) {
  const input = document.getElementById(parameterId);
  const display = document.getElementById(parameterId + '-value');
  const fill = document.getElementById(parameterId + '-fill');

  if (display && input) {
    const value = input.value;
    display.textContent = AIDevelopmentSectionGenerator.formatValue(value, format, unit);
  }

  if (fill && input) {
    const percent = ((input.value - input.min) / (input.max - input.min)) * 100;
    fill.style.width = percent + '%';
  }
}

function updateAppState(parameterId, value) {
  appState.inputs[parameterId] = isNaN(value) ? value : Number(value);
  AIDevelopmentSectionGenerator.updateSummaryCards();
  console.log(`✓ ${parameterId} updated to ${value}`);
}

function toggleSection(sectionId, element) {
  const form = document.getElementById(sectionId + '-form');
  const chevron = document.getElementById(sectionId + '-chevron');
  
  if (form) {
    if (form.style.display === 'none' || form.style.display === '') {
      form.style.display = 'grid';
      if (chevron) chevron.style.transform = 'rotate(0deg)';
    } else {
      form.style.display = 'none';
      if (chevron) chevron.style.transform = 'rotate(180deg)';
    }
  }
}

function toggleCostBreakdown(event) {
  event.preventDefault();
  const breakdownElement = document.getElementById('cost-breakdown-summary');
  if (breakdownElement) {
    breakdownElement.classList.toggle('hidden');
  }
}
