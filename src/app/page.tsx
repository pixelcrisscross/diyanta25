import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, History, HeartHandshake } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'home-hero');

  return (
    <div className="flex flex-col gap-8">
      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl font-bold font-headline mb-4 text-foreground">
              Welcome to MindBloom
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Your safe space for mental wellness. Understand your emotional
              well-being and discover strategies to thrive.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/assessment">
                  Start New Assessment <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <div className="relative min-h-[250px] md:min-h-[400px]">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            </div>
          )}
        </div>
      </Card>
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="hover:border-primary/80 transition-colors">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary rounded-full">
                <History className="h-6 w-6 text-secondary-foreground" />
              </div>
              <CardTitle className="text-xl font-headline">
                Review Your Journey
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Explore your past assessment results to see your progress and
              patterns over time.
            </p>
            <Button variant="outline" asChild>
              <Link href="/history">View Assessment History</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="hover:border-primary/80 transition-colors">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary rounded-full">
                <HeartHandshake className="h-6 w-6 text-secondary-foreground" />
              </div>
              <CardTitle className="text-xl font-headline">
                Get Professional Support
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              For critical concerns, it's important to talk to a professional.
              Find resources to connect with a counselor.
            </p>
            <Button variant="outline" asChild>
              <Link href="/support">Contact a Counselor</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
