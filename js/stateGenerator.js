class StateGenerator {
  static generateInitialState(config) {
    if (!config) {
      console.error('Config required to generate state');
      return null;
    }

    const state = {
      inputs: {},
      assumptions: {},
      calculated: {},
      summary: {}
    };

    // Initialize inputs from config parameters
    config.sections?.forEach(section => {
      section.parameters?.forEach(param => {
        state.inputs[param.id] = UIGenerator.parseValue(param.default, param.type);
      });
    });

    // Initialize assumptions from yearly data
    state.assumptions = {
      year_1: config.assumptions.yearlyData[0],
      year_2: config.assumptions.yearlyData[1],
      year_3: config.assumptions.yearlyData[2],
      year_4: config.assumptions.yearlyData[3],
      year_5: config.assumptions.yearlyData[4]
    };

    // Initialize calculated structure
    state.calculated = {
      current_state: {},
      development: {},
      year_1: {},
      year_2: {},
      year_3: {},
      year_4: {},
      year_5: {},
      summary: {
        vendor: {},
        customer: {}
      }
    };

    return state;
  }

  static syncFormToState(config) {
    if (!window.appState) {
      console.error('appState not initialized');
      return false;
    }

    let syncedCount = 0;

    config.sections?.forEach(section => {
      section.parameters?.forEach(param => {
        const inputEl = document.getElementById(param.id);
        if (inputEl) {
          const value = UIGenerator.parseValue(inputEl.value, param.type);
          appState.inputs[param.id] = value;
          syncedCount++;
        }
      });
    });

    console.log(`✓ State synchronized: ${syncedCount} parameters`);
    return true;
  }

  static syncStateToForm(config) {
    if (!window.appState) {
      console.error('appState not initialized');
      return false;
    }

    let syncedCount = 0;

    config.sections?.forEach(section => {
      section.parameters?.forEach(param => {
        const inputEl = document.getElementById(param.id);
        if (inputEl) {
          const stateValue = appState.inputs[param.id];
          if (stateValue !== null && stateValue !== undefined) {
            inputEl.value = stateValue;
            UIGenerator.updateSliderDisplay(inputEl);
            syncedCount++;
          }
        }
      });
    });

    console.log(`✓ Form synchronized: ${syncedCount} parameters`);
    return true;
  }

  static updateInputValue(parameterId, value) {
    const inputEl = document.getElementById(parameterId);
    if (!inputEl) {
      console.warn(`Input element ${parameterId} not found`);
      return false;
    }

    inputEl.value = value;
    UIGenerator.updateSliderDisplay(inputEl);

    if (window.appState) {
      const param = ConfigLoader.getParameter(parameterId);
      if (param) {
        appState.inputs[parameterId] = UIGenerator.parseValue(value, param.type);
      }
    }

    return true;
  }

  static getInputValue(parameterId) {
    if (!window.appState) return null;
    return appState.inputs[parameterId] || null;
  }

  static getAllInputValues() {
    if (!window.appState) return null;
    return { ...appState.inputs };
  }

  static resetToDefaults(config) {
    config.sections?.forEach(section => {
      section.parameters?.forEach(param => {
        StateGenerator.updateInputValue(param.id, param.default);
      });
    });

    console.log('✓ All inputs reset to defaults');
  }
}
