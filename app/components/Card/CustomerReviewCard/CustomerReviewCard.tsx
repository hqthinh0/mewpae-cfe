import { Card, CardSection, Image, Text, Badge, Button, Group } from '@mantine/core';
import { IconStar } from '@tabler/icons-react';

const CustomerReviewCard = () => {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <CardSection>
        {/* <Image src="/logo.ico" alt="logo" width={100} height={100} /> */}
        <Group>

        <IconStar size={16} color="yellow" />
        <IconStar size={16} color="yellow" />
        <IconStar size={16} color="yellow" />
        <IconStar size={16} color="yellow" />
        <IconStar size={16} color="yellow" />
        </Group>
      </CardSection>
      <CardSection>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, molestias ducimus corrupti aspernatur, perspiciatis alias incidunt hic ipsum distinctio dolor qui in quisquam molestiae iure sapiente voluptatum facilis nostrum pariatur!
      </CardSection>
      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>Norway Fjord Adventures</Text>
        <Badge color="pink">On Sale</Badge>
      </Group>

      <Text size="sm" c="dimmed">
        With Fjord Tours you can explore more of the magical fjord landscapes with tours and
        activities on and around the fjords of Norway
      </Text>

      <Button color="blue" fullWidth mt="md" radius="md">
        Book classic tour now
      </Button>
    </Card>
  )
}

export default CustomerReviewCard;