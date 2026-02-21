/**
 * 分类接口
 */
export interface Category {
  /** 唯一标识 */
  id: string
  /** 分类名称 */
  name: string
  /** 分类颜色 (hex) */
  color: string
  /** 分类图标 */
  icon?: string
  /** 创建时间 */
  createdAt: string
}
