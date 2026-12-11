import { Tab, TabContent, TabList, TabPanel, Tabs } from '@angular/aria/tabs';
import { Component } from '@angular/core';
import { GlobalHeader } from '../../components/layout/global-header/global-header';
import { AppearanceSettings } from './components/appearance-settings/appearance-settings';
import { ProfileSettings } from './components/profile-settings/profile-settings';

@Component({
  imports: [TabList, Tab, Tabs, TabPanel, TabContent, ProfileSettings, AppearanceSettings, GlobalHeader],
  selector: 'app-settings',
  templateUrl: './settings.html',
})
export class Settings {}
