import React from 'react'
import { Empty as AntEmpty, Button } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

interface EmptyProps {
  /** 空状态描述文字 */
  description?: string
  /** 是否显示创建按钮 */
  showCreateButton?: boolean
  /** 创建按钮文字 */
  createButtonText?: string
  /** 创建按钮点击事件 */
  onCreateClick?: () => void
  /** 自定义图片 */
  image?: React.ReactNode
  /** 自定义样式类名 */
  className?: string
}

/**
 * 空状态组件
 * 用于展示无数据时的占位内容
 */
export const Empty: React.FC<EmptyProps> = ({
  description = '暂无数据',
  showCreateButton = false,
  createButtonText = '立即创建',
  onCreateClick,
  image,
  className
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 ${className || ''}`}>
      <AntEmpty
        image={image || AntEmpty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span className="text-gray-500 text-sm">
            {description}
          </span>
        }
      >
        {showCreateButton && onCreateClick && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={onCreateClick}
            className="mt-4"
          >
            {createButtonText}
          </Button>
        )}
      </AntEmpty>
    </div>
  )
}

export default Empty