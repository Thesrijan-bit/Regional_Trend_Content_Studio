
(function () {
  'use strict';

  var REGIONS = [
    { id: 'delhi', label: 'Delhi', group: 'India' },
    { id: 'mumbai', label: 'Mumbai', group: 'India' },
    { id: 'bengaluru', label: 'Bengaluru', group: 'India' },
    { id: 'chennai', label: 'Chennai', group: 'India' },
    { id: 'hyderabad', label: 'Hyderabad', group: 'India' },
    { id: 'pune', label: 'Pune', group: 'India' },
    { id: 'kolkata', label: 'Kolkata', group: 'India' },
    { id: 'solan', label: 'Solan', group: 'India' },
    { id: 'new-york', label: 'New York', group: 'Global' },
    { id: 'london', label: 'London', group: 'Global' },
    { id: 'tokyo', label: 'Tokyo', group: 'Global' },
    { id: 'singapore', label: 'Singapore', group: 'Global' },
    { id: 'dubai', label: 'Dubai', group: 'Global' },
    { id: 'global', label: 'Global', group: 'Global' }
  ];

  var CATEGORIES = [
    'All Categories',
    'Gaming',
    'News',
    'Fashion',
    'Food',
    'Tech & AI',
    'Fitness',
    'Finance',
    'Entertainment'
  ];

  var AUDIENCES = [
    'All Audiences',
    'Gen Z',
    'Students',
    'Working Professionals',
    'Creators',
    'Parents'
  ];

  var STORAGE_KEYS = {
    IDEAS: 'rtcs_saved_ideas_v1',
    PRESETS: 'rtcs_saved_presets_v1'
  };

  
  var API_CONFIG = {
    mode: 'mock',
    baseUrl: '',
    endpoint: '/trends'
  };

  window.TrendConfig = {
    REGIONS: REGIONS,
    CATEGORIES: CATEGORIES,
    AUDIENCES: AUDIENCES,
    STORAGE_KEYS: STORAGE_KEYS,
    API_CONFIG: API_CONFIG
  };
})();
