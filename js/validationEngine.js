class ValidationEngine {
  static validate(parameterId, value) {
    const param = ConfigLoader.getParameter(parameterId);
    if (!param) {
      console.warn(`Parameter ${parameterId} not found`);
      return { valid: false, errors: ['Parameter not found'] };
    }

    const validation = param.validation || {};
    const errors = [];

    // Type validation
    const typeError = this.validateType(value, validation.type);
    if (typeError) errors.push(typeError);

    // Required validation
    if (validation.required && (value === null || value === '' || value === undefined)) {
      errors.push('This field is required');
    }

    // Range validation
    if (validation.min !== null && validation.min !== undefined) {
      const numValue = parseFloat(value);
      if (numValue < validation.min) {
        errors.push(`Minimum value is ${validation.min}`);
      }
    }

    if (validation.max !== null && validation.max !== undefined) {
      const numValue = parseFloat(value);
      if (numValue > validation.max) {
        errors.push(`Maximum value is ${validation.max}`);
      }
    }

    // Custom validation
    if (validation.customValidator) {
      const customError = this.runCustomValidator(validation.customValidator, value);
      if (customError) errors.push(customError);
    }

    return {
      valid: errors.length === 0,
      errors,
      parameterId
    };
  }

  static validateType(value, expectedType) {
    if (value === null || value === undefined || value === '') {
      return null; // Empty values handled by required check
    }

    switch (expectedType) {
      case 'number':
      case 'currency':
      case 'percentage':
      case 'decimal':
        if (isNaN(parseFloat(value))) {
          return `Must be a valid number`;
        }
        break;
      case 'string':
        if (typeof value !== 'string') {
          return `Must be text`;
        }
        break;
      case 'boolean':
        if (typeof value !== 'boolean' && value !== 'true' && value !== 'false') {
          return `Must be true or false`;
        }
        break;
    }

    return null;
  }

  static runCustomValidator(validatorName, value) {
    // Example: if validatorName is 'isPositive', call window.validators.isPositive(value)
    if (window.validators && typeof window.validators[validatorName] === 'function') {
      try {
        const result = window.validators[validatorName](value);
        return result ? null : `Validation failed: ${validatorName}`;
      } catch (error) {
        console.error(`Custom validator error: ${validatorName}`, error);
        return `Validator error`;
      }
    }
    return null;
  }

  static validateAllInputs() {
    const config = ConfigLoader.getConfig();
    if (!config) return { valid: false, errors: ['Config not loaded'] };

    const allErrors = {};
    let hasErrors = false;

    config.sections?.forEach(section => {
      section.parameters?.forEach(param => {
        const inputEl = document.getElementById(param.id);
        if (inputEl) {
          const validation = this.validate(param.id, inputEl.value);
          if (!validation.valid) {
            allErrors[param.id] = validation.errors;
            hasErrors = true;
            this.displayError(param.id, validation.errors[0]);
          } else {
            this.clearError(param.id);
          }
        }
      });
    });

    return {
      valid: !hasErrors,
      errors: allErrors
    };
  }

  static displayError(parameterId, errorMessage) {
    const element = document.getElementById(parameterId);
    if (!element) return;

    const groupEl = element.closest('.input-group');
    if (!groupEl) return;

    // Remove existing error
    const existingError = groupEl.querySelector('.validation-error');
    if (existingError) existingError.remove();

    // Add new error
    const errorEl = document.createElement('div');
    errorEl.className = 'validation-error text-red-500 text-sm mt-1';
    errorEl.textContent = '✗ ' + errorMessage;
    groupEl.appendChild(errorEl);

    element.classList.add('input-error');
  }

  static clearError(parameterId) {
    const element = document.getElementById(parameterId);
    if (!element) return;

    const groupEl = element.closest('.input-group');
    if (!groupEl) return;

    const errorEl = groupEl.querySelector('.validation-error');
    if (errorEl) errorEl.remove();

    element.classList.remove('input-error');
  }

  static displayConfigErrors(errors) {
    console.error('Config validation errors:');
    errors.forEach((error, index) => {
      console.error(`  ${index + 1}. ${error}`);
    });

    const errorContainer = document.getElementById('config-errors');
    if (errorContainer) {
      errorContainer.innerHTML = `
        <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <h3 class="text-red-800 font-bold mb-2">⚠️ Configuration Errors:</h3>
          <ul class="text-red-700 text-sm space-y-1">
            ${errors.map(e => `<li>• ${e}</li>`).join('')}
          </ul>
        </div>
      `;
    }
  }
}

// Global validation function called from inputs
function validateInputValue(element) {
  const validation = ValidationEngine.validate(element.id, element.value);
  if (!validation.valid) {
    ValidationEngine.displayError(element.id, validation.errors[0]);
  } else {
    ValidationEngine.clearError(element.id);
  }
}
