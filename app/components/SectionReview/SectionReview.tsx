import { Container, Group, Center, Stack, Title, Divider, Text, Box } from "@mantine/core";
import CarouselReview from "../Carousel/CarouselReview/CarouselReview";

const data = [
    {
      image:
        'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
      name: 'John Doe',
      review: 'Best forests to visit in North America',
      destination: 'North America',
      stars: 5,
    },
    {
      image:
        'https://images.unsplash.com/photo-1559494007-9f5847c49d94?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
      name: 'Jane Doe',
      review: 'Hawaii beaches review: better than you think',
      destination: 'Hawaii',
      stars: 4,
    },
    {
      image:
        'https://images.unsplash.com/photo-1608481337062-4093bf3ed404?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
      name: 'John Doe',
      review: 'Mountains at night: 12 best locations to enjoy the view',
      destination: 'Mountains',
      stars: 3,
    },
    {
      image:
        'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
      name: 'Jane Doe',
      review: 'Aurora in Norway: when to visit for best experience',
      destination: 'Norway',
      stars: 2,
    },
    {
      image:
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
      name: 'John Doe',
      review: 'Best places to visit this winter',
      destination: 'Winter',
      stars: 1,
    },
  ];

const SectionReview = () => {
    return (
        <Box bg="gray.0" py={80} size="xl" >
            <Container size="xl">
                <Stack gap="md" align="center">
                    <Title order={2} size="2.5rem" fw={700} c="dark" ta="center" style={{ lineHeight: 1.3 }}>Đánh giá của khách hàng</Title>
                    <Divider  w="20%" mx="auto" color="#0f75ff" size="lg" />
                    <Text size="md" c="dimmed" ta="center" style={{ lineHeight: 1.8 }}>Những chia sẽ và cảm nhận thực tế từ khách hàng đã trải nghiệm dịch vụ của chúng tôi</Text>
                </Stack>
                <CarouselReview data={data} />
            </Container>
        </Box>
    )
}

export default SectionReview;