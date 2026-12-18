import { useLocalSearchParams } from "expo-router";
import { ServerUnavailablePage } from "@/features/servers/components/server-unavailable-page";
import {
  permitsAgentSettings,
  ServerAgentsSection,
  useAgentSettingsAvailable,
} from "@/features/servers/screens/server-settings-sections";
import { SettingsContent } from "@/features/settings/components/settings-content";

export function ServerAgentsScreen() {
  const { t } = useText();
  const { serverId } = useLocalSearchParams<{ serverId: string }>();
  const available = useAgentSettingsAvailable(serverId);
  if (!available)
    return <ServerUnavailablePage serverId={serverId} permits={(checks) => permitsAgentSettings(checks, serverId)} />;
  return (
    <SettingsContent>
      {available ? (
      <ServerAgentsSection serverId={serverId} />
      ) : (
        <SettingsNote>{t("mobile.server.settings.agentsUnavailable")}</SettingsNote>
      )}
    </SettingsContent>
  );
}
