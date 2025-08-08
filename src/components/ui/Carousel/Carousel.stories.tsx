import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Card, CardContent } from '../Card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './index';

const meta: Meta<typeof Carousel> = {
    title: 'UI/Carousel',
    component: Carousel,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'A carousel component for displaying content in a scrollable container. Built with Embla Carousel for smooth animations and accessibility.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        orientation: {
            control: { type: 'select' },
            options: ['horizontal', 'vertical'],
            description: 'The orientation of the carousel',
        },
    },
    args: {
        orientation: 'horizontal',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data for carousel items
const sampleImages = [
    'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
    'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
    'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
    'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
    'https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80',
];

const sampleCards = [
    { title: 'Card 1', description: 'This is the first card in the carousel.' },
    { title: 'Card 2', description: 'This is the second card in the carousel.' },
    { title: 'Card 3', description: 'This is the third card in the carousel.' },
    { title: 'Card 4', description: 'This is the fourth card in the carousel.' },
    { title: 'Card 5', description: 'This is the fifth card in the carousel.' },
];

// Basic carousel
export const Default: Story = {
    render: () => (
        <div className="w-full max-w-xs">
            <Carousel>
                <CarouselContent>
                    {sampleImages.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex aspect-square items-center justify-center p-6">
                                        <img
                                            src={image}
                                            alt={`Slide ${index + 1}`}
                                            className="w-full h-full object-cover rounded-md"
                                        />
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    ),
};

// Image gallery
export const ImageGallery: Story = {
    render: () => (
        <div className="w-full max-w-2xl">
            <Carousel className="w-full">
                <CarouselContent>
                    {sampleImages.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1">
                                <Card>
                                    <CardContent className="p-0">
                                        <img
                                            src={image}
                                            alt={`Gallery image ${index + 1}`}
                                            className="w-full h-64 object-cover rounded-t-lg"
                                        />
                                        <div className="p-4">
                                            <h3 className="font-semibold">Image {index + 1}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Beautiful landscape photography
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Image gallery carousel with navigation buttons.',
            },
        },
    },
};

// Card carousel
export const CardCarousel: Story = {
    render: () => (
        <div className="w-full max-w-4xl">
            <Carousel className="w-full">
                <CarouselContent className="-ml-2 md:-ml-4">
                    {sampleCards.map((card, index) => (
                        <CarouselItem
                            key={index}
                            className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
                        >
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex aspect-square items-center justify-center p-6">
                                        <div className="text-center">
                                            <h3 className="text-lg font-semibold">{card.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-2">
                                                {card.description}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Card carousel with multiple items visible at once.',
            },
        },
    },
};

// Vertical carousel
export const VerticalCarousel: Story = {
    render: () => (
        <div className="h-96 w-full max-w-xs">
            <Carousel orientation="vertical" className="w-full max-w-xs">
                <CarouselContent className="-mt-4">
                    {sampleImages.map((image, index) => (
                        <CarouselItem key={index} className="pt-4">
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex aspect-square items-center justify-center p-6">
                                        <img
                                            src={image}
                                            alt={`Vertical slide ${index + 1}`}
                                            className="w-full h-full object-cover rounded-md"
                                        />
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical carousel with top and bottom navigation.',
            },
        },
    },
};

// Auto-playing carousel
export const AutoPlaying: Story = {
    render: () => {
        const [api, setApi] = useState<any>();

        React.useEffect(() => {
            if (!api) return;

            const interval = setInterval(() => {
                api.scrollNext();
            }, 3000);

            return () => clearInterval(interval);
        }, [api]);

        return (
            <div className="w-full max-w-2xl">
                <Carousel setApi={setApi} className="w-full">
                    <CarouselContent>
                        {sampleImages.map((image, index) => (
                            <CarouselItem key={index}>
                                <div className="p-1">
                                    <Card>
                                        <CardContent className="p-0">
                                            <img
                                                src={image}
                                                alt={`Auto-playing slide ${index + 1}`}
                                                className="w-full h-64 object-cover rounded-t-lg"
                                            />
                                            <div className="p-4">
                                                <h3 className="font-semibold">
                                                    Auto Slide {index + 1}
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    This slide changes automatically every 3 seconds
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Auto-playing carousel that advances every 3 seconds.',
            },
        },
    },
};

// Custom styling
export const CustomStyling: Story = {
    render: () => (
        <div className="w-full max-w-2xl">
            <Carousel className="w-full">
                <CarouselContent>
                    {sampleImages.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1">
                                <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                                    <CardContent className="p-0">
                                        <img
                                            src={image}
                                            alt={`Custom styled slide ${index + 1}`}
                                            className="w-full h-64 object-cover rounded-t-lg"
                                        />
                                        <div className="p-4">
                                            <h3 className="font-semibold text-purple-800">
                                                Custom Slide {index + 1}
                                            </h3>
                                            <p className="text-sm text-purple-600">
                                                This carousel has custom purple styling
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="bg-purple-600 text-white hover:bg-purple-700" />
                <CarouselNext className="bg-purple-600 text-white hover:bg-purple-700" />
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Carousel with custom purple styling and colored navigation buttons.',
            },
        },
    },
};

// Multiple items per view
export const MultipleItems: Story = {
    render: () => (
        <div className="w-full max-w-4xl">
            <Carousel
                opts={{
                    align: 'start',
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                    {sampleCards.map((card, index) => (
                        <CarouselItem
                            key={index}
                            className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4"
                        >
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex aspect-square items-center justify-center p-6">
                                        <div className="text-center">
                                            <h3 className="text-lg font-semibold">{card.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-2">
                                                {card.description}
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Carousel showing multiple items per view with responsive sizing.',
            },
        },
    },
};

// Without navigation buttons
export const WithoutNavigation: Story = {
    render: () => (
        <div className="w-full max-w-xs">
            <Carousel>
                <CarouselContent>
                    {sampleImages.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="p-1">
                                <Card>
                                    <CardContent className="flex aspect-square items-center justify-center p-6">
                                        <img
                                            src={image}
                                            alt={`Slide ${index + 1}`}
                                            className="w-full h-full object-cover rounded-md"
                                        />
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Carousel without navigation buttons - users can swipe or use keyboard.',
            },
        },
    },
};
