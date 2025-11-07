// Global application state and validators
window.appState = null;
window.validators = {
  isPositive: (value) => parseFloat(value) > 0,
  isNonNegative: (value) => parseFloat(value) >= 0,
  isValidEmail: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
};

// Initialize application
async function initializeApp() {
  try {
    console.log('🚀 Initializing application...');

    // Step 1: Load config
    console.log('📋 Loading configuration...');
    const config = await ConfigLoader.loadConfig('healthcare-vendor');

    // Step 2: Apply branding from config
    console.log('🎨 Applying branding...');
    BrandingManager.initialize(config);

    // Step 3: Validate config
    console.log('✓ Config loaded, validating...');
    const configValidation = ConfigLoader.validateConfig();
    if (!configValidation.valid) {
      console.error('❌ Config validation failed:');
      ValidationEngine.displayConfigErrors(configValidation.errors);
      throw new Error('Invalid configuration');
    }
    console.log('✓ Config validation passed');

    // Step 4: Generate initial state
    console.log('🔄 Generating application state...');
    window.appState = StateGenerator.generateInitialState(config);
    console.log('✓ Application state created');

    // Step 5: Generate UI
    console.log('🎨 Generating UI from config...');
    const vendorFormContainer = document.getElementById('vendor-form-container');
    if (vendorFormContainer) {
      const vendorHTML = UIGenerator.generateVendorInfoSection(config);
      vendorFormContainer.innerHTML = vendorHTML;
      console.log('✓ Vendor info section generated');
    }

    const aiDevFormContainer = document.getElementById('ai-dev-form-container');
    if (aiDevFormContainer) {
      const aiDevHTML = AIDevelopmentSectionGenerator.generate();
      aiDevFormContainer.innerHTML = aiDevHTML;
      AIDevelopmentSectionGenerator.initializeEventListeners();
      console.log('✓ AI development section generated');
    }

    // Step 6: Setup event listeners
    console.log('📌 Setting up event listeners...');
    setupEventListeners(config);

    // Step 7: Display initial values
    console.log('📊 Displaying initial values...');
    StateGenerator.syncStateToForm(config);

    console.log('✅ Initialization complete');
    return true;

  } catch (error) {
    console.error('❌ Initialization failed:', error);
    const errorContainer = document.getElementById('config-errors');
    if (errorContainer) {
      errorContainer.innerHTML = `
        <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <h3 class="text-red-800 font-bold mb-2">⚠️ Initialization Error:</h3>
          <p class="text-red-700 text-sm">${error.message}</p>
        </div>
      `;
    }
    return false;
  }
}

function setupEventListeners(config) {
  // Calculate button
  const calculateBtn = document.getElementById('calculate-roi-btn');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
      console.log('🧮 Starting calculation...');
      
      // Sync form to state
      StateGenerator.syncFormToState(config);
      
      // Validate all inputs
      const validation = ValidationEngine.validateAllInputs();
      if (!validation.valid) {
        console.error('❌ Validation failed - fix errors before calculating');
        return;
      }

      // Run calculations
      console.log('✓ All inputs valid, running calculations');
      const engine = new CalculationEngine(config, appState);
      const results = engine.calculate();
      
      // Log detailed breakdown
      engine.logDetailedBreakdown();
      
      // Update results display
      ResultsSectionGenerator.updateDisplay(config, results);
      
      // Scroll to results
      setTimeout(() => {
        const resultsSection = document.querySelector('.results-section');
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);

      console.log('✅ Calculation and display complete');
    });
  }

  // Reset button
  const resetBtn = document.getElementById('reset-inputs-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      StateGenerator.resetToDefaults(config);
    });
  }

  // Input change listeners
  config.sections?.forEach(section => {
    section.parameters?.forEach(param => {
      const inputEl = document.getElementById(param.id);
      if (inputEl) {
        inputEl.addEventListener('change', () => {
          StateGenerator.syncFormToState(config);
        });
      }
    });
  });

  console.log('✓ Event listeners configured');
}

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
