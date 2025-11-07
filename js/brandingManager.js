/**
 * Branding Manager
 * Dynamically applies branding from config to UI
 */

class BrandingManager {
  static config = null;

  /**
   * Initialize branding from config
   */
  static initialize(config) {
    this.config = config;
    this.applyBranding();
  }

  /**
   * Apply all branding elements from config
   */
  static applyBranding() {
    if (!this.config || !this.config.branding) {
      console.warn('⚠️ No branding config found');
      return;
    }

    const branding = this.config.branding;

    // Update page title
    this.updatePageTitle(branding);

    // Update header
    this.updateHeader(branding);

    // Update meta tags
    this.updateMetaTags(branding);

    // Update CSS variables for colors
    this.updateCSSVariables(branding);

    console.log('✅ Branding applied:', branding.appName);
  }

  /**
   * Update page title and meta
   */
  static updatePageTitle(branding) {
    const titleText = `${branding.appName} - ${branding.tagline}`;
    document.title = titleText;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = branding.description || branding.tagline;
  }

  /**
   * Update header with branding
   */
  static updateHeader(branding) {
    const header = document.querySelector('header');
    if (!header) return;

    // Update header background
    if (branding.headerStyle === 'dark-gradient' && branding.headerBackground) {
      header.className = `bg-gradient-to-r ${branding.headerBackground} shadow-lg py-8 px-4 md:px-8 sticky top-0 z-40`;
    }

    // Update logo and title section
    const logoContainer = header.querySelector('[class*="w-16"]');
    if (logoContainer) {
      logoContainer.innerHTML = `<span class="text-3xl">${branding.logo}</span>`;
      if (branding.logoBackgroundGradient) {
        logoContainer.className = `flex-shrink-0 w-16 h-16 bg-gradient-to-br ${branding.logoBackgroundGradient} rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform`;
      }
    }

    // Update app name
    const titleElement = header.querySelector('h1');
    if (titleElement) {
      titleElement.textContent = branding.appName;
      titleElement.className = 'text-3xl font-bold text-white';
    }

    // Update tagline
    const taglineElement = header.querySelector('p');
    if (taglineElement) {
      taglineElement.textContent = branding.tagline;
      taglineElement.className = 'text-blue-200 text-sm font-medium mt-1';
    }
  }

  /**
   * Update meta tags
   */
  static updateMetaTags(branding) {
    // Update favicon emoji
    if (branding.favicon) {
      const faviconLink = document.querySelector('link[rel="icon"]');
      if (faviconLink) {
        faviconLink.href = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${branding.favicon}</text></svg>`;
      }
    }

    // Add/update theme color
    let themeColor = document.querySelector('meta[name="theme-color"]');
    if (!themeColor) {
      themeColor = document.createElement('meta');
      themeColor.name = 'theme-color';
      document.head.appendChild(themeColor);
    }
    themeColor.content = branding.primaryColor;
  }

  /**
   * Update CSS variables for colors
   */
  static updateCSSVariables(branding) {
    const root = document.documentElement;

    // Set primary color
    if (branding.primaryColor) {
      root.style.setProperty('--color-primary', branding.primaryColor);
    }

    // Set secondary color
    if (branding.secondaryColor) {
      root.style.setProperty('--color-secondary', branding.secondaryColor);
    }

    // Set accent colors
    if (branding.accentColors) {
      Object.entries(branding.accentColors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
    }
  }

  /**
   * Get branding value
   */
  static getBranding(key) {
    if (!this.config || !this.config.branding) return null;
    return this.config.branding[key];
  }

  /**
   * Export branding for use in other components
   */
  static getBrandingConfig() {
    return this.config?.branding || {};
  }
}
