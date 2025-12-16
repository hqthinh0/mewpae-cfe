'use client';
import { Box, Stack, GridCol, Card, Badge, Text, Button, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

export interface VisaCardData {
  title: string;
  description: string;
  image: string;
  badgeText: string; 
  buttonColor?: string;
  txtColor?: string;
}

interface SectionVisaServiceCardProps {
  data: VisaCardData;
  gridSpan?: { base?: number; sm?: number; md?: number };
}

export function SectionVisaServiceCard({ 
  data, 
  gridSpan = { base: 12, sm: 6, md: 3 } 
}: SectionVisaServiceCardProps) {
  const t = useTranslations('visa');
  
  return (
    <GridCol span={gridSpan}>
      <Card 
        shadow="sm" 
        padding={0} 
        radius={10}
        style={{ 
          overflow: 'hidden', 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box
          style={{
            position: 'relative',
            height: 200,
            backgroundImage: `url(${data.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
       
        </Box>
        <Stack gap="sm" p={20} style={{ flex: 1 }}>
          <Box style={{ 
            display: 'flex', 
            flexDirection: 'row', 
            alignItems: 'flex-start',
          }}>
            <Title style={{ flex: 1, marginTop:-6 }} fw={700} size="h3" c="dark">
              {data.title}
            </Title>
            <Badge
              c={data.txtColor} 
              style={{
                textTransform: 'none',
                fontWeight: 600, 
                backgroundColor: data.buttonColor,
              }}
            > 
              {data.badgeText}
            </Badge>
          </Box>
          
          <Text size="sm" c={'#5c8ba3'} style={{ lineHeight: 1.6 }}>
            {data.description}
          </Text>
          <Button 
            variant="subtle" 
            color={'#2cadee'}
            rightSection={<IconArrowRight size={18} />}
            size="md"
            px={0}
            style={{ 
              alignSelf: 'flex-start', 
              fontWeight: 700,
              fontSize: '13px', 
            }}
          >
            {t('pageVisa.popularVisas.details')}
          </Button>
        </Stack>
      </Card>
    </GridCol>
  );
}
