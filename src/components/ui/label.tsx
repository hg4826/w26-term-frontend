// shadcn/ui(new-york v4) 구조를 참고해 직접 작성한 UI 컴포넌트: 폼 라벨 (Radix Label)
// (작업 환경에서 shadcn CLI 레지스트리 접속이 차단되어 CLI 대신 수동 작성)
import * as React from 'react'
import { Label as LabelPrimitive } from 'radix-ui'
import { cn } from '@/lib/utils'

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn('flex items-center gap-2 text-sm leading-none font-medium select-none', className)}
      {...props}
    />
  )
}

export { Label }
