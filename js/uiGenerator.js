class UIGenerator {
  static generateVendorInfoSection(config) {
    const vendorSection = config.sections.find(s => s.id === 'vendor-info');
    if (!vendorSection) {
      console.error('Vendor info section not found in config');
      return '';
    }

    let html = `
    <section id="vendor-info-section" class="py-12 px-4 md:px-8 max-w-5xl mx-auto">
      <div class="mb-8">
        <h2 class="text-3xl font-bold text-gray-800 mb-2">${vendorSection.icon} ${vendorSection.title}</h2>
        <p class="text-gray-600">${vendorSection.description}</p>
      </div>

      <form id="vendor-info-form" class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
    `;

    vendorSection.parameters.forEach(param => {
      html += UIGenerator.generateParameterInput(param, config);
    });

    html += `
        </div>
      </form>
    </section>
    `;

    return html;
  }

  static generateParameterInput(param, config) {
    const validation = param.validation || {};
    const display = param.display || {};
    const inputType = param.inputType || 'slider';

    let inputHtml = '';

    switch (inputType) {
      case 'slider':
        inputHtml = UIGenerator.generateSliderInput(param, display);
        break;
      case 'input':
        inputHtml = UIGenerator.generateTextInput(param, validation);
        break;
      case 'dropdown':
        inputHtml = UIGenerator.generateDropdown(param);
        break;
      case 'toggle':
        inputHtml = UIGenerator.generateToggle(param);
        break;
      default:
        inputHtml = UIGenerator.generateSliderInput(param, display);
    }

    return `
    <div class="input-group" data-param-id="${param.id}">
      <div class="input-label-row">
        <label for="${param.id}" class="input-label">${param.label}</label>
        <div class="tooltip-icon">
          ⓘ
          <div class="tooltip-box">
            ${param.description}
            <div class="tooltip-arrow"></div>
          </div>
        </div>
      </div>
      <div class="value-display">
        <span class="value-badge ${display.badge || 'blue-badge'}" id="${param.id}_display">
          ${UIGenerator.formatValue(param.default, param.type, param.unit)}
        </span>
      </div>
      ${inputHtml}
      ${param.validation?.required ? '<span class="text-red-500 text-xs">* Required</span>' : ''}
    </div>
    `;
  }

  static generateSliderInput(param, display) {
    return `
    <div class="slider-container">
      <div class="slider-track"></div>
      <div class="slider-fill" id="${param.id}_fill" style="background: linear-gradient(to right, #10b981, #14b8a6);"></div>
      <input 
        type="range" 
        id="${param.id}"
        name="${param.id}"
        value="${param.default}"
        min="${param.min}"
        max="${param.max}"
        step="${param.step}"
        class="slider-modern"
        data-type="${param.type}"
        data-unit="${param.unit || ''}"
        aria-label="${param.label}"
        oninput="UIGenerator.updateSliderDisplay(this); validateInputValue(this)"
      />
    </div>
    <div class="range-labels">
      <span>${UIGenerator.formatValue(param.min, param.type, '')}</span>
      <span>${UIGenerator.formatValue(param.max, param.type, '')}</span>
    </div>
    `;
  }

  static generateTextInput(param, validation) {
    return `
    <input 
      type="text" 
      id="${param.id}"
      name="${param.id}"
      value="${param.default}"
      min="${param.min || ''}"
      max="${param.max || ''}"
      step="${param.step || ''}"
      class="input-text"
      data-type="${param.type}"
      placeholder="${param.label}"
      ${validation.required ? 'required' : ''}
      oninput="UIGenerator.updateInputDisplay(this); validateInputValue(this)"
    />
    `;
  }

  static generateDropdown(param) {
    const options = param.options || [];
    let html = `<select id="${param.id}" name="${param.id}" class="input-dropdown" oninput="validateInputValue(this)">`;
    
    options.forEach(option => {
      const selected = option.value === param.default ? 'selected' : '';
      html += `<option value="${option.value}" ${selected}>${option.label}</option>`;
    });
    
    html += `</select>`;
    return html;
  }

  static generateToggle(param) {
    const checked = param.default ? 'checked' : '';
    return `
    <div class="toggle-container">
      <input 
        type="checkbox" 
        id="${param.id}"
        name="${param.id}"
        ${checked}
        class="toggle-input"
        oninput="validateInputValue(this)"
      />
      <label for="${param.id}" class="toggle-label"></label>
    </div>
    `;
  }

  static updateSliderDisplay(element) {
    const param = ConfigLoader.getParameter(element.id);
    if (!param) return;

    const displayEl = document.getElementById(`${element.id}_display`);
    if (displayEl) {
      displayEl.textContent = UIGenerator.formatValue(element.value, param.type, param.unit);
    }

    const fillEl = document.getElementById(`${element.id}_fill`);
    if (fillEl) {
      const percent = ((element.value - element.min) / (element.max - element.min)) * 100;
      fillEl.style.width = percent + '%';
    }

    // Update app state
    if (window.appState) {
      appState.inputs[element.id] = UIGenerator.parseValue(element.value, param.type);
    }
  }

  static updateInputDisplay(element) {
    const param = ConfigLoader.getParameter(element.id);
    if (!param) return;

    const displayEl = document.getElementById(`${element.id}_display`);
    if (displayEl) {
      displayEl.textContent = UIGenerator.formatValue(element.value, param.type, param.unit);
    }

    if (window.appState) {
      appState.inputs[element.id] = UIGenerator.parseValue(element.value, param.type);
    }
  }

  static formatValue(value, type, unit) {
    if (value === null || value === undefined) return '-';

    let formatted = '';

    switch (type) {
      case 'currency':
        formatted = '$' + parseFloat(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        break;
      case 'percentage':
        formatted = parseFloat(value).toFixed(1) + '%';
        break;
      case 'number':
        formatted = parseFloat(value).toLocaleString('en-US', { maximumFractionDigits: 0 });
        break;
      case 'decimal':
        formatted = parseFloat(value).toFixed(2);
        break;
      default:
        formatted = value;
    }

    return unit ? `${formatted} ${unit}` : formatted;
  }

  static parseValue(value, type) {
    switch (type) {
      case 'currency':
      case 'number':
      case 'percentage':
      case 'decimal':
        return parseFloat(value);
      case 'boolean':
        return value === 'true' || value === true;
      default:
        return value;
    }
  }
}
