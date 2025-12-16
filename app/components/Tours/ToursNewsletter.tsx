'use client';

import { FormEvent, useState } from 'react';
import { Box, Button, Container, Group, Stack, Text, TextInput, Title } from '@mantine/core';

export function ToursNewsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // In a real app, this would call an API.
    setSubmitted(true);
  };

  return (
    <Box
      component="section"
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e5e7eb',
        paddingBlock: '3.5rem',
      }}
    >
      <Container size="xl">
        <Group justify="space-between" align="center" gap="xl" wrap="wrap">
          <Stack gap={4} style={{ maxWidth: 520 }}>
            <Title
              order={2}
              fz={{ base: 24, md: 28 }}
              fw={800}
              c="#0f172a"
              style={{ letterSpacing: '-0.02em' }}
            >
              Đăng ký nhận tin khuyến mãi
            </Title>
            <Text fz="sm" c="dimmed">
              Nhận ngay voucher giảm giá 10% cho lần đặt tour đầu tiên khi đăng ký nhận bản tin..
            </Text>
          </Stack>

          <Box
            component="form"
            onSubmit={handleSubmit}
            aria-label="Đăng ký nhận tin khuyến mãi"
            style={{
              display: 'flex',
              gap: 12,
              width: '100%',
              maxWidth: 420,
            }}
          >
            <TextInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.currentTarget.value)}
              placeholder="Nhập email của bạn"
              required
              radius="md"
              size="sm"
              style={{ flex: 1 }}
              styles={{
                input: {
                  backgroundColor: '#f9fafb',
                  borderColor: '#d1d5db',
                  height: 44,
                  fontSize: 14,
                },
              }}
            />
            <Button
              type="submit"
              radius="md"
              size="sm"
              style={{
                paddingInline: 24,
                height: 44,
                backgroundColor: '#2badee',
                boxShadow: '0 10px 25px rgba(43,173,238,0.35)',
                fontWeight: 700,
              }}
            >
              {submitted ? 'Đã đăng ký' : 'Đăng ký'}
            </Button>
          </Box>
        </Group>
      </Container>
    </Box>
  );
}
