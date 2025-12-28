declare module 'lucide-react' {
  import * as React from 'react'

  export interface LucideProps extends React.SVGProps<SVGSVGElement> {
    color?: string
    size?: string | number
    absoluteStrokeWidth?: boolean
  }

  export type LucideIcon = React.FC<LucideProps>

  export const icons: Record<string, LucideIcon>

  const defaultExport: Record<string, LucideIcon>
  export default defaultExport
}