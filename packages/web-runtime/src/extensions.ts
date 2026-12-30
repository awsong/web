import { computed, markRaw } from 'vue'
import { preferencesPanelExtensionPoint } from './extensionPoints'
import AppTokens from './components/Account/AppTokens.vue'
import {
  AccountExtension,
  DefaultProgressBar,
  defineExtension,
  progressBarExtensionPoint,
  $gettext
} from '@opencloud-eu/web-pkg'

export const extensions = () => {
  return computed(() => [
    {
      id: 'com.github.opencloud-eu.web.runtime.preferences-panels.app-tokens',
      type: 'accountExtension',
      label: () => $gettext('App Tokens'),
      icon: 'key-2',
      extensionPointIds: [preferencesPanelExtensionPoint.id],
      content: AppTokens
    } as AccountExtension,
    defineExtension(progressBarExtensionPoint, {
      id: 'com.github.opencloud-eu.web.runtime.default-progress-bar',
      content: markRaw(DefaultProgressBar),
      userPreference: {
        optionLabel: $gettext('Default progress bar')
      }
    })
  ])
}
