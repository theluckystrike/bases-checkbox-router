import { PluginSettingTab, type SettingDefinitionItem, type Setting } from 'obsidian';
import { sponsorsSettingItems, proNoticeKind, renderProValueCard } from './license/github-obsidian';
import { PRO_UI } from './pro';
import type BasesCheckboxRouterPlugin from './main';
import { helloSettingItems } from './hello/settings';

export class RouterSettingTab extends PluginSettingTab {
	constructor(app: ConstructorParameters<typeof PluginSettingTab>[0], readonly router: BasesCheckboxRouterPlugin) { super(app, router); }
	getSettingDefinitions(): SettingDefinitionItem[] {
		// The product rows, then the "More from NoteMods" card (packages/hello).
		return [...this.productSettingDefinitions(), ...helloSettingItems()];
	}

	productSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{
				name: 'Pro catalog value',
				visible: () => !this.router.pro || proNoticeKind(this.router.pro) === 'pitch',
				render: (setting: Setting) => {
					setting.settingEl.empty();
					renderProValueCard(setting.settingEl, {
						pluginId: 'bases-checkbox-router',
						surface: 'settings',
						detail: PRO_UI.proSummary,
						proFeatures: [
							'Save note-type routing rules such as book=read and movie=watched for the main Status column',
							'Add extra routed Boolean columns with their own independent key priority lists',
							'Display the exact source property key beside each routed control across every column',
						],
					});
				},
			},
			...(this.router.pro ? sponsorsSettingItems(this.router.pro, PRO_UI) : []),
		];
	}
}
