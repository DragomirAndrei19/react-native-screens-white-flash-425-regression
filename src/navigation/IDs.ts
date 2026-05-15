const IDs = {
  // ROOT STACK
  Login: 'Login',
  AuthenticatedTabs: 'AuthenticatedTabs',

  // Secondary root-level
  SettingsSubscreen1: 'SettingsSubscreen1',
  SettingsSubscreen2: 'SettingsSubscreen2',
  ListDetail: 'ListDetail',
  ImageViewer: 'ImageViewer',

  // TABS
  HomeTab: 'HomeTab',
  ListTab: 'ListTab',
  SettingsTab: 'SettingsTab',

  // TAB STACK SCREENS
  ListMain: 'ListMain',
  SettingsMain: 'SettingsMain',

  // HOME STACK SCREENS
  Home: 'Home',
  HomeSubscreen1: 'HomeSubscreen1',
  HomeSubscreen2: 'HomeSubscreen2',
} as const;

export default IDs;
