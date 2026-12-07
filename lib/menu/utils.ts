import { MenuItemData } from './types'

/**
 * 检查指定菜单项是否有子节点被选中。
 * @internal
 */
export function hasSelectedDescendant(
  item: MenuItemData,
  selectedKey?: string
): boolean {
  if (!selectedKey || !item.children) return false
  return item.children.some(child => {
    if (child.key === selectedKey) return true
    if (child.children) return hasSelectedDescendant(child, selectedKey)
    return false
  })
}
