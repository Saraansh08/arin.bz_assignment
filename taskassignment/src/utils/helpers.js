// Date formatting utilities
export const formatDate = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatDateForInput = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

// Number formatting utilities
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString();
};

export const formatPercentage = (value, total) => {
  if (!total || total === 0) return '0%';
  return ((value / total) * 100).toFixed(2) + '%';
};

// Campaign metrics calculations
export const calculateCTR = (clicks, impressions) => {
  if (!impressions || impressions === 0) return 0;
  return ((clicks / impressions) * 100).toFixed(2);
};

export const calculateConversionRate = (conversions, clicks) => {
  if (!clicks || clicks === 0) return 0;
  return ((conversions / clicks) * 100).toFixed(2);
};

export const calculateCostPerConversion = (cost, conversions) => {
  if (!conversions || conversions === 0) return 0;
  return (cost / conversions).toFixed(2);
};

// Validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateCampaignName = (name) => {
  return name && name.trim().length > 0 && name.length <= 255;
};

export const validateDate = (date) => {
  if (!date) return false;
  const d = new Date(date);
  return d instanceof Date && !isNaN(d);
};

export const validatePositiveInteger = (value) => {
  const num = parseInt(value);
  return !isNaN(num) && num >= 0;
};

// Form validation
export const validateCampaignForm = (formData) => {
  const errors = {};

  if (!validateCampaignName(formData.campaign_name)) {
    errors.campaign_name = 'Campaign name is required and must be less than 255 characters';
  }

  if (!validateDate(formData.date)) {
    errors.date = 'Please provide a valid date';
  }

  if (!validatePositiveInteger(formData.impressions)) {
    errors.impressions = 'Impressions must be a non-negative number';
  }

  if (!validatePositiveInteger(formData.clicks)) {
    errors.clicks = 'Clicks must be a non-negative number';
  }

  if (!validatePositiveInteger(formData.conversions)) {
    errors.conversions = 'Conversions must be a non-negative number';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateLoginForm = (formData) => {
  const errors = {};

  if (!validateEmail(formData.email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateSignupForm = (formData) => {
  const errors = {};

  if (!formData.username || formData.username.trim().length === 0) {
    errors.username = 'Username is required';
  }

  if (!validateEmail(formData.email)) {
    errors.email = 'Please provide a valid email address';
  }

  if (!validatePassword(formData.password)) {
    errors.password = 'Password must be at least 6 characters long';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Sorting utilities
export const sortCampaigns = (campaigns, sortBy, sortOrder = 'desc') => {
  return [...campaigns].sort((a, b) => {
    let valueA, valueB;

    switch (sortBy) {
      case 'date':
        valueA = new Date(a.date);
        valueB = new Date(b.date);
        break;
      case 'campaign_name':
        valueA = a.campaign_name.toLowerCase();
        valueB = b.campaign_name.toLowerCase();
        break;
      case 'impressions':
      case 'clicks':
      case 'conversions':
        valueA = a[sortBy];
        valueB = b[sortBy];
        break;
      case 'ctr':
        valueA = calculateCTR(a.clicks, a.impressions);
        valueB = calculateCTR(b.clicks, b.impressions);
        break;
      case 'conversion_rate':
        valueA = calculateConversionRate(a.conversions, a.clicks);
        valueB = calculateConversionRate(b.conversions, b.clicks);
        break;
      default:
        return 0;
    }

    if (sortOrder === 'asc') {
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
    } else {
      return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
    }
  });
};

// Filter utilities
export const filterCampaigns = (campaigns, filters) => {
  return campaigns.filter(campaign => {
    // Name filter
    if (filters.name && !campaign.campaign_name.toLowerCase().includes(filters.name.toLowerCase())) {
      return false;
    }

    // Date range filter
    if (filters.startDate) {
      const campaignDate = new Date(campaign.date);
      const startDate = new Date(filters.startDate);
      if (campaignDate < startDate) return false;
    }

    if (filters.endDate) {
      const campaignDate = new Date(campaign.date);
      const endDate = new Date(filters.endDate);
      if (campaignDate > endDate) return false;
    }

    return true;
  });
};

// Debounce utility for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Local storage utilities
export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
};

// Error handling utilities
export const getErrorMessage = (error) => {
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  if (error?.error) return error.error;
  return 'An unexpected error occurred';
};

// Campaign summary calculations
export const calculateCampaignSummary = (campaigns) => {
  if (!campaigns || campaigns.length === 0) {
    return {
      totalCampaigns: 0,
      totalImpressions: 0,
      totalClicks: 0,
      totalConversions: 0,
      averageCTR: 0,
      averageConversionRate: 0
    };
  }

  const totals = campaigns.reduce((acc, campaign) => {
    acc.impressions += campaign.impressions || 0;
    acc.clicks += campaign.clicks || 0;
    acc.conversions += campaign.conversions || 0;
    return acc;
  }, { impressions: 0, clicks: 0, conversions: 0 });

  return {
    totalCampaigns: campaigns.length,
    totalImpressions: totals.impressions,
    totalClicks: totals.clicks,
    totalConversions: totals.conversions,
    averageCTR: calculateCTR(totals.clicks, totals.impressions),
    averageConversionRate: calculateConversionRate(totals.conversions, totals.clicks)
  };
};