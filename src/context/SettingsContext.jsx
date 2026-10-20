/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_STORE_SETTINGS, subscribeStoreSettings } from '../services/settingsService';

const SettingsContext = createContext(DEFAULT_STORE_SETTINGS);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_STORE_SETTINGS);

  useEffect(() => subscribeStoreSettings(setSettings), []);

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useStoreSettings() {
  return useContext(SettingsContext);
}
