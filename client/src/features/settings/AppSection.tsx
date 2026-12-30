import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useT } from '@/i18n/useT'
import { IS_MAC } from '@/lib/platform'
import { SettingsRow, SETTINGS_CONTROL_CLASS } from './SettingsLayout'

/**
 * 「通用」组里的开机自启那一行，以及定制版新增的两项。
 *
 * 定制版新增两项：
 *  · 「托盘图标」开关：托盘菜单里选了「隐藏托盘图标」之后，只能在这里恢复。
 *  · 「退出 SayIt」按钮：托盘图标隐藏后菜单里的「退出」也没了，这是剩下的出口。
 */
export default function AppSection({
  autoLaunch,
  onToggleAutoLaunch,
  trayIconHidden,
  onToggleTrayIcon,
  onQuit,
  ready = true,
  animate = true,
}: {
  autoLaunch: boolean
  onToggleAutoLaunch: () => void
  /** 为 true 表示托盘图标当前被隐藏（Switch 显示的是「显示图标」，所以取反） */
  trayIconHidden: boolean
  onToggleTrayIcon: () => void
  onQuit: () => void
  ready?: boolean
  animate?: boolean
}) {
  const t = useT()
  return (
    <>
      {/* mac 上叫「登录时打开」，没有「开机」这个说法 */}
      <SettingsRow
        titleId="auto-launch-label"
        title={t(IS_MAC ? 'settings.app.autoLaunchMac' : 'settings.app.autoLaunch')}
        description={t(IS_MAC ? 'settings.app.autoLaunchDescMac' : 'settings.app.autoLaunchDesc')}
        control={<Switch checked={autoLaunch} onChange={onToggleAutoLaunch} labelledBy="auto-launch-label" noAnimation={!animate} hidden={!ready} />}
      />
      <SettingsRow
        titleId="tray-icon-label"
        title={t('settings.app.trayIcon')}
        description={t('settings.app.trayIconDesc')}
        control={<Switch checked={!trayIconHidden} onChange={onToggleTrayIcon} labelledBy="tray-icon-label" noAnimation={!animate} hidden={!ready} />}
      />
      <SettingsRow
        titleId="quit-app-label"
        title={t('settings.app.quit')}
        description={t('settings.app.quitDesc')}
        wideControl
        control={(
          <Button variant="outline" size="sm" className={SETTINGS_CONTROL_CLASS} hidden={!ready} onClick={onQuit}>
            {t('settings.app.quit')}
          </Button>
        )}
      />
    </>
  )
}
