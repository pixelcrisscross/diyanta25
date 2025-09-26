import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Phone, Mail, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SupportPage() {
    const supportImage = PlaceHolderImages.find(img => img.id === 'support-hero');
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Professional Support</h1>
        <p className="text-lg text-muted-foreground mt-2">
          It's okay to ask for help. Reach out to a professional to talk things through.
        </p>
      </div>

      <Alert variant="destructive" className="max-w-3xl mx-auto">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Immediate Crisis Support</AlertTitle>
        <AlertDescription>
            If you are in a crisis or any other person may be in danger, please don't use this site. 
            Contact a crisis hotline or go to the nearest emergency room.
            <br />
            <strong>National Suicide Prevention Lifeline: 988</strong>
        </AlertDescription>
      </Alert>

      <Card>
        <div className="grid md:grid-cols-2">
            {supportImage && (
                <div className="relative min-h-[250px] rounded-t-lg md:rounded-l-lg md:rounded-tr-none overflow-hidden">
                    <Image
                        src={supportImage.imageUrl}
                        alt={supportImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={supportImage.imageHint}
                    />
                </div>
            )}
            <div className="p-8">
                <h2 className="text-2xl font-semibold font-headline mb-4">University Counseling Services</h2>
                <p className="text-muted-foreground mb-6">
                    Our university provides confidential counseling services free of charge for all students.
                </p>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full">
                            <Phone className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                            <p className="font-semibold">By Phone</p>
                            <a href="tel:555-123-4567" className="text-primary hover:underline">555-123-4567</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary rounded-full">
                            <Mail className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                            <p className="font-semibold">By Email</p>
                            <a href="mailto:counseling@university.edu" className="text-primary hover:underline">counseling@university.edu</a>
                        </div>
                    </div>
                </div>
                <Button size="lg" className="w-full mt-8">Schedule an Appointment</Button>
            </div>
        </div>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>Please note: The contact information above is for demonstration purposes only.</p>
      </div>
    </div>
  );
}
