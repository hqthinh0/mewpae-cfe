import { Overlay, Title, Text, Container, Button, Image } from "@mantine/core";

type HeroBannerProps = {
  backgroundImage: string;
	title: string;
	content: string;
  alt?: string;
};

export function HeroBanner({ backgroundImage, title, content,  alt}: HeroBannerProps) {
  return (
    <div className="relative min-h-105 overflow-hidden">
      {/* Background image */}
      <Image
        src={backgroundImage}
        alt={alt}
        radius={0}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark overlay */}
      <Overlay color="#000" opacity={0.65} zIndex={1} />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center text-white px-6 py-24">
        <Title order={1} className="text-4xl md:text-5xl font-extrabold">
          {title}
          <Text component="span" inherit className="text-blue-400">
            
          </Text>
        </Title>

        <Container size={640}>
          <Text size="lg" className="mt-4 text-white/90">
           {content}
          </Text>
        </Container>

     
      </div>
    </div>
  );
}
