import { T, useMessages } from "gt-react";
import {
  getClientSettings,
  updateClientSettings,
  useClientSettings,
} from "../../hooks/useSettings";
import { MenuCheckboxItem, MenuGroup, MenuGroupLabel, MenuItem, MenuSeparator } from "../ui/menu";
import {
  isDefaultThreadDetails,
  resolveThreadDetailsVisibility,
  RESET_THREAD_DETAILS,
  setThreadDetailsItem,
  THREAD_DETAILS_ITEMS,
} from "./threadDetailsItems";

/** Menu body with the thread details card's options. The card's context menu and Settings share it. */
export function ThreadDetailsItemsMenuItems({ onCard = false }: { onCard?: boolean }) {
  const visibility = useClientSettings(resolveThreadDetailsVisibility);
  const openByDefault = useClientSettings((settings) => settings.threadDetailsOpenByDefault);
  const isDefault = useClientSettings(isDefaultThreadDetails);
  const m = useMessages();
  return (
    <>
      <MenuCheckboxItem
        checked={openByDefault}
        // Unchecking can close the card, and a menu left open would return with it.
        closeOnClick={onCard}
        onCheckedChange={(checked) => updateClientSettings({ threadDetailsOpenByDefault: checked })}
      >
        <T>Open by default</T>
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuGroup>
        <MenuGroupLabel>
          <T>Show in thread details</T>
        </MenuGroupLabel>
        {THREAD_DETAILS_ITEMS.map((item) => (
          <MenuCheckboxItem
            key={item.id}
            checked={visibility[item.id]}
            onCheckedChange={(checked) =>
              updateClientSettings({
                threadDetailsItems: setThreadDetailsItem(getClientSettings(), item, checked),
              })
            }
          >
            {m(item.label)}
          </MenuCheckboxItem>
        ))}
      </MenuGroup>
      <MenuSeparator />
      <MenuItem disabled={isDefault} onClick={() => updateClientSettings(RESET_THREAD_DETAILS)}>
        <T>Reset to default</T>
      </MenuItem>
    </>
  );
}
