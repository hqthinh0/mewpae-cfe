'use client';

import { Affix, ActionIcon, Button, Group, Text, Box } from '@mantine/core';
import { IconPhone } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

// Messenger Icon SVG (Lightning bolt)
const MessengerIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.5 2L6 13h5l-1.5 9 7.5-11h-5L13.5 2z"
      fill="white"
      stroke="white"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

// Zalo Icon SVG (Z in circle)
const ZaloIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <text
      x="12"
      y="17"
      textAnchor="middle"
      fontSize="16"
      fontWeight="bold"
      fill="white"
      fontFamily="Arial, sans-serif"
    >
      Z
    </text>
  </svg>
);

export function FloatingContact() {
  const phoneNumber = '0979 880 333';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 1000);
  }, []);

  const iconAnimation = {
    animation: mounted
      ? 'fadeInUp 0.6s ease-out forwards'
      : 'none',
    opacity: mounted ? 1 : 0,
  };

  const messengerAnimation = {
    ...iconAnimation,
    animationDelay: '0.1s',
  };

  const zaloAnimation = {
    ...iconAnimation,
    animationDelay: '0.2s',
  };

  const phoneAnimation = {
    ...iconAnimation,
    animationDelay: '0.3s',
  };

  return (
    <Affix position={{ bottom: 20, left: 20 }}>
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          {/* Messenger Icon */}
          <ActionIcon
            component="a"
            href="https://m.me/your-page"
            target="_blank"
            rel="noopener noreferrer"
            size={56}
            radius="xl"
            className="floating-contact-icon"
            style={{
              backgroundColor: '#E3F2FD',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              ...messengerAnimation,
            }}
            styles={{
              root: {
                '&:hover': {
                  backgroundColor: '#BBDEFB',
                  boxShadow: '0 6px 20px rgba(24, 119, 242, 0.3)',
                },
              },
            }}
          >
            <Box
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: '#1877F2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.3s ease',
              }}
            >
              <MessengerIcon size={24} />
            </Box>
          </ActionIcon>

          {/* Zalo Icon */}
          <ActionIcon
            component="a"
            href="https://zalo.me/0979880333"
            target="_blank"
            rel="noopener noreferrer"
            size={56}
            radius="xl"
            className="floating-contact-icon"
            style={{
              backgroundColor: '#E3F2FD',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              ...zaloAnimation,
            }}
            styles={{
              root: {
                '&:hover': {
                  backgroundColor: '#BBDEFB',
                  boxShadow: '0 6px 20px rgba(0, 104, 255, 0.3)',
                },
              },
            }}
          >
            <Box
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: '#0068FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.3s ease',
              }}
            >
              <ZaloIcon size={24} />
            </Box>
          </ActionIcon>

          {/* Phone Icon with Extended Button */}
          <Group gap={0} align="center" style={phoneAnimation}>
            <ActionIcon
              component="a"
              href={`tel:${phoneNumber.replace(/\s/g, '')}`}
              size={56}
              radius="xl"
              className="floating-contact-icon"
              style={{
                backgroundColor: '#FFEBEE',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              }}
              styles={{
                root: {
                  '&:hover': {
                    backgroundColor: '#FFCDD2',
                    boxShadow: '0 6px 20px rgba(233, 30, 99, 0.3)',
                  },
                },
              }}
            >
              <Box
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: '#E91E63',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.3s ease',
                }}
              >
                <IconPhone size={24} color="white" />
              </Box>
            </ActionIcon>
            <Button
              component="a"
              href={`tel:${phoneNumber.replace(/\s/g, '')}`}
              radius="md"
              size="md"
              className="floating-contact-phone-button"
              style={{
                backgroundColor: '#E91E63',
                border: 'none',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                marginLeft: -8,
                paddingLeft: 20,
                paddingRight: 16,
                height: 56,
              }}
              styles={{
                root: {
                  '&:hover': {
                    backgroundColor: '#C2185B',
                  },
                },
              }}
            >
              <Text fw={600} size="md" c="white">
                {phoneNumber}
              </Text>
            </Button>
          </Group>
        </Box>
    </Affix>
  );
}
