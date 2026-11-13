import { Card, Text, Button, Group } from '@mantine/core'
import { IconExternalLink } from '@tabler/icons-react'
import './ClassCard.css'

function ClassCard(props) {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder className="class-card">
      {/* Block header with custom color */}
      <div className="card-header" style={{ borderLeftColor: props.color }}>
        <Text size="sm" fw={700} c="dimmed">
          {props.block}
        </Text>
        <Text size="lg" fw={700} mt="xs">
          {props.name}
        </Text>
        <Text size="sm" c="dimmed" mt={4}>
          {props.time}
        </Text>
      </div>

      {/* Description */}
      <Text size="sm" mt="md" c="dimmed">
        {props.description}
      </Text>

      {/* Canvas link button */}
      <Group mt="md">
        <Button
          component="a"
          href={props.canvasUrl}
          target="_blank"
          variant="light"
          rightSection={<IconExternalLink size={16} />}
        >
          Go to Canvas
        </Button>
      </Group>
    </Card>
  )
}

export default ClassCard
