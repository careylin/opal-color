import type { ReactNode } from 'react'
import { Heading, Stack, Text } from '@careylin/crystals'
import styles from './AppToolbar.module.css'

interface AppToolbarProps {
  title: ReactNode
  /** A line of copy beside the title. */
  description?: ReactNode
  /** Controls for the trailing side of the toolbar. */
  children?: ReactNode
}

/**
 * The app's top toolbar, the same pattern as iris's AppHeader: the title leads
 * (with an optional line of copy), global controls trail, and one rule sits
 * under the row. Put it in a padded `PageLayoutHeader`. Nothing here is specific
 * to opal, so it could move into Crystals.
 */
export function AppToolbar({ title, description, children }: AppToolbarProps) {
  return (
    <Stack
      className={styles.toolbar}
      direction="row"
      justify="between"
      align="center"
      wrap
      gap={200}
    >
      <Stack direction="row" align="baseline" wrap gap={300}>
        <Heading as="h1" size={500}>
          {title}
        </Heading>
        {description ? (
          <Text size={100} color="secondary">
            {description}
          </Text>
        ) : null}
      </Stack>
      {children ? (
        <Stack direction="row" align="center" wrap gap={150}>
          {children}
        </Stack>
      ) : null}
    </Stack>
  )
}
