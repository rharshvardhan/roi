class ConfigLoader {
  static configCache = null;
  static currentUseCase = 'healthcare-vendor';

  static async loadConfig(useCase = 'healthcare-vendor') {
    try {
      const response = await fetch(`./config/${useCase}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load config: ${response.statusText}`);
      }
      this.configCache = await response.json();
      this.currentUseCase = useCase;
      console.log('✓ Config loaded:', useCase);
      return this.configCache;
    } catch (error) {
      console.error('❌ Config load error:', error);
      throw error;
    }
  }

  static getConfig() {
    if (!this.configCache) {
      console.warn('Config not loaded yet');
      return null;
    }
    return this.configCache;
  }

  static getSection(sectionId) {
    const config = this.getConfig();
    if (!config) return null;
    return config.sections.find(s => s.id === sectionId);
  }

  static getParameter(parameterId) {
    const config = this.getConfig();
    if (!config) return null;
    
    for (const section of config.sections) {
      if (section.parameters) {
        const param = section.parameters.find(p => p.id === parameterId);
        if (param) return param;
      }
    }
    return null;
  }

  static validateConfig() {
    const config = this.getConfig();
    if (!config) return { valid: false, errors: ['Config not loaded'] };
    
    const errors = [];

    if (!config.version) errors.push('Missing version');
    if (!config.sections || !Array.isArray(config.sections)) errors.push('Missing or invalid sections array');
    if (!config.calculations || !Array.isArray(config.calculations)) errors.push('Missing or invalid calculations array');

    config.sections?.forEach((section, i) => {
      if (!section.id) errors.push(`Section ${i} missing id`);
      if (!section.title) errors.push(`Section ${i} missing title`);
      
      // Check for either parameters or cards (results sections have cards)
      const hasParameters = section.parameters && Array.isArray(section.parameters);
      const hasCards = section.cards && Array.isArray(section.cards);
      
      if (!hasParameters && !hasCards) {
        errors.push(`Section ${section.id} has neither parameters nor cards`);
      }

      // Validate parameters if present
      section.parameters?.forEach((param, j) => {
        if (!param.id) errors.push(`Section ${section.id}, parameter ${j} missing id`);
        if (!param.type) errors.push(`Parameter ${param.id} missing type`);
        if (!param.default && param.default !== 0) errors.push(`Parameter ${param.id} missing default`);
        if (!param.label) errors.push(`Parameter ${param.id} missing label`);
      });

      // Validate cards if present
      section.cards?.forEach((card, j) => {
        if (!card.id) errors.push(`Section ${section.id}, card ${j} missing id`);
        if (!card.title) errors.push(`Card ${card.id} missing title`);
        if (!card.metric) errors.push(`Card ${card.id} missing metric`);
      });
    });

    config.calculations?.forEach((calc, i) => {
      if (!calc.id) errors.push(`Calculation ${i} missing id`);
      if (!calc.formula) errors.push(`Calculation ${calc.id} missing formula`);
    });

    return {
      valid: errors.length === 0,
      errors
    };
  }
}
